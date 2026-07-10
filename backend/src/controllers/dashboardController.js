const User = require('../models/User');
const Reservation = require('../models/Reservation');
const Bill = require('../models/Bill');
const Inventory = require('../models/Inventory');

// @desc    Get dashboard statistics
// @route   GET /api/dashboard/stats
// @access  Private/Admin
const getDashboardStats = async (req, res) => {
    try {
        // 1. Total Customers
        const totalCustomers = await User.countDocuments({ isAdmin: false });

        // 2. Reservations grouping
        const totalReservations = await Reservation.countDocuments();
        const pendingReservations = await Reservation.countDocuments({ status: 'pending' });
        const confirmedReservations = await Reservation.countDocuments({ status: 'confirmed' });

        // 3. Revenue calculation
        const bills = await Bill.find({ paymentStatus: 'paid' });
        const totalRevenue = bills.reduce((acc, bill) => acc + bill.grandTotal, 0);

        // 4. Inventory Status (Low Stock)
        const lowStockItems = await Inventory.find({ quantity: { $lt: 10 } });

        // 5. Recent Activities
        const recentReservations = await Reservation.find({})
            .sort({ createdAt: -1 })
            .limit(5)
            .populate('user', 'name');

        const recentBills = await Bill.find({})
            .sort({ createdAt: -1 })
            .limit(5)
            .populate('user', 'name');

        res.json({
            stats: {
                totalCustomers,
                totalReservations,
                pendingReservations,
                confirmedReservations,
                totalRevenue,
                lowStockCount: lowStockItems.length,
            },
            lowStockItems,
            recentActivities: {
                reservations: recentReservations,
                bills: recentBills
            }
        });
    } catch (error) {
        console.error('Dashboard Stats Error:', error);
        res.status(500).json({ message: 'Server Error fetching dashboard stats' });
    }
};

// @desc    Get analytics data (monthly trends, etc.)
// @route   GET /api/dashboard/analytics
// @access  Private/Admin
const getAnalyticsData = async (req, res) => {
    try {
        // 1. Monthly Revenue & Reservations (last 6 months)
        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

        const revenueData = await Bill.aggregate([
            { $match: { createdAt: { $gte: sixMonthsAgo }, paymentStatus: 'paid' } },
            {
                $group: {
                    _id: { month: { $month: "$createdAt" }, year: { $year: "$createdAt" } },
                    totalRevenue: { $sum: "$grandTotal" },
                    count: { $sum: 1 }
                }
            },
            { $sort: { "_id.year": 1, "_id.month": 1 } }
        ]);

        const reservationData = await Reservation.aggregate([
            { $match: { createdAt: { $gte: sixMonthsAgo } } },
            {
                $group: {
                    _id: { month: { $month: "$createdAt" }, year: { $year: "$createdAt" } },
                    totalGuests: { $sum: "$guests" },
                    count: { $sum: 1 }
                }
            },
            { $sort: { "_id.year": 1, "_id.month": 1 } }
        ]);

        // 2. Inventory by Category
        const inventoryData = await Inventory.aggregate([
            {
                $group: {
                    _id: "$category",
                    value: { $sum: "$quantity" }
                }
            }
        ]);

        // 3. Mocked Popular Menu Items (as we don't have order model)
        const popularMenuItems = [
            { name: 'Veg Buffet', value: 45 },
            { name: 'Non-Veg Buffet', value: 32 },
            { name: 'Dessert Platter', value: 18 },
            { name: 'Premium Mocktails', value: 12 },
            { name: 'Sea Food Special', value: 8 },
        ];

        // Format data for Recharts
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        
        const formattedTrends = revenueData.map((item, index) => ({
            name: months[item._id.month - 1],
            revenue: item.totalRevenue,
            reservations: reservationData[index]?.count || 0
        }));

        res.json({
            trends: formattedTrends,
            inventory: inventoryData.map(i => ({ name: i._id, value: i.value })),
            popularMenuItems
        });

    } catch (error) {
        console.error('Dashboard Analytics Error:', error);
        res.status(500).json({ message: 'Server Error fetching analytics' });
    }
};

module.exports = { getDashboardStats, getAnalyticsData };
