const PDFDocument = require('pdfkit');

/**
 * Generates a professional invoice PDF
 * @param {Object} bill - The bill object populated with reservation and user data
 * @param {Object} res - Express response object to stream the PDF
 */
const generateInvoicePDF = (bill, res) => {
    const doc = new PDFDocument({ margin: 50 });

    // Stream the PDF directly to the response
    doc.pipe(res);

    // Header
    doc
        .fillColor('#444444')
        .fontSize(20)
        .text('Buffet Management System', 110, 57)
        .fontSize(10)
        .text('Invoice', 200, 65, { align: 'right' })
        .text(`Date: ${new Date().toLocaleDateString()}`, 200, 80, { align: 'right' })
        .moveDown();

    // Invoice Info
    doc
        .fillColor('#000000')
        .fontSize(15)
        .text(`Invoice #INV-${bill._id.toString().slice(-6).toUpperCase()}`, 50, 150);

    const customerInfoTop = 180;
    doc
        .fontSize(10)
        .text('Customer Name:', 50, customerInfoTop)
        .text(bill.user.name, 150, customerInfoTop)
        .text('Customer Email:', 50, customerInfoTop + 15)
        .text(bill.user.email, 150, customerInfoTop + 15)
        .text('Reservation ID:', 50, customerInfoTop + 30)
        .text(bill.reservation._id.toString(), 150, customerInfoTop + 30)
        .moveDown();

    // Items Header
    const tableTop = 250;
    doc
        .font('Helvetica-Bold')
        .text('Description', 50, tableTop)
        .text('Guests', 280, tableTop)
        .text('Price/Guest', 350, tableTop)
        .text('Total', 450, tableTop);

    doc.moveTo(50, tableTop + 15).lineTo(550, tableTop + 15).stroke();

    // Items
    const itemTop = tableTop + 30;
    doc
        .font('Helvetica')
        .text('Buffet Package', 50, itemTop)
        .text(bill.reservation.guests.toString(), 280, itemTop)
        .text(`Rs. ${(bill.subTotal / bill.reservation.guests).toFixed(2)}`, 350, itemTop)
        .text(`Rs. ${bill.subTotal.toFixed(2)}`, 450, itemTop);

    // Totals
    const subtotalTop = itemTop + 50;
    doc
        .font('Helvetica-Bold')
        .text('Subtotal:', 350, subtotalTop)
        .text(`Rs. ${bill.subTotal.toFixed(2)}`, 450, subtotalTop)
        .text('GST (18%):', 350, subtotalTop + 15)
        .text(`Rs. ${bill.tax.toFixed(2)}`, 450, subtotalTop + 15)
        .fontSize(12)
        .text('Grand Total:', 350, subtotalTop + 40)
        .text(`Rs. ${bill.grandTotal.toFixed(2)}`, 450, subtotalTop + 40);

    // Footer
    doc
        .fontSize(10)
        .text('Thank you for dining with us!', 50, 700, { align: 'center', width: 500 });

    doc.end();
};

module.exports = { generateInvoicePDF };
