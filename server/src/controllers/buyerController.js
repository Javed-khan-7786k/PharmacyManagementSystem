const Buyer = require('../models/Buyer');
const Bill = require('../models/Bill');

// Helper to auto-generate patient code PAT-XXXX
const generatePatientCode = async () => {
  const count = await Buyer.countDocuments();
  return `PAT-${1000 + count + 1}`;
};

exports.getBuyers = async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};
    if (search) {
      const searchRegex = new RegExp(search, 'i');
      query = {
        $or: [
          { name: searchRegex },
          { phone: searchRegex },
          { patientCode: searchRegex },
          { email: searchRegex }
        ]
      };
    }
    const buyers = await Buyer.find(query).sort({ createdAt: -1 });
    res.json(buyers);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch buyers', error: err.message });
  }
};

exports.createBuyer = async (req, res) => {
  try {
    const { name, phone, email, address, medicalHistory, allergies } = req.body;
    if (!name || !phone) {
      return res.status(400).json({ message: 'Buyer Name and Phone Number are required.' });
    }

    const patientCode = await generatePatientCode();
    const buyer = new Buyer({
      patientCode,
      name,
      phone,
      email: email || '',
      address: address || '',
      medicalHistory: medicalHistory || 'No chronic condition noted',
      allergies: allergies || 'No Allergies',
      registeredBy: req.user._id
    });

    await buyer.save();
    res.status(201).json({ message: 'Buyer registered successfully', buyer });
  } catch (err) {
    res.status(500).json({ message: 'Failed to create buyer', error: err.message });
  }
};

exports.deleteBuyer = async (req, res) => {
  try {
    const { id } = req.params;
    const buyer = await Buyer.findByIdAndDelete(id);
    if (!buyer) {
      return res.status(404).json({ message: 'Buyer record not found' });
    }
    res.json({ message: 'Buyer record deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete buyer', error: err.message });
  }
};

exports.getBuyerHistory = async (req, res) => {
  try {
    const { id } = req.params;
    const buyer = await Buyer.findById(id);
    if (!buyer) {
      return res.status(404).json({ message: 'Buyer not found' });
    }

    // Search bills matching buyerRef or matching buyer phone/name
    const bills = await Bill.find({
      $or: [
        { buyerRef: buyer._id },
        { 'buyer.phone': buyer.phone }
      ]
    }).populate('cashier', 'name role').sort({ createdAt: -1 });

    let totalSpend = 0;
    const medicinesSummaryMap = {};

    bills.forEach(bill => {
      totalSpend += bill.netTotal;
      bill.items.forEach(item => {
        if (!medicinesSummaryMap[item.name]) {
          medicinesSummaryMap[item.name] = {
            name: item.name,
            totalQty: 0,
            totalSpent: 0,
            orderCount: 0
          };
        }
        medicinesSummaryMap[item.name].totalQty += item.qty;
        medicinesSummaryMap[item.name].totalSpent += (item.qty * item.price);
        medicinesSummaryMap[item.name].orderCount += 1;
      });
    });

    const medicinesSummary = Object.values(medicinesSummaryMap);

    res.json({
      buyer,
      summary: {
        totalSpend,
        totalBills: bills.length,
        medicinesSummary
      },
      bills
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch buyer history', error: err.message });
  }
};

exports.importBuyers = async (req, res) => {
  try {
    const { buyers } = req.body;
    if (!Array.isArray(buyers) || buyers.length === 0) {
      return res.status(400).json({ message: 'Invalid or empty buyers array.' });
    }

    const createdList = [];
    let startCount = await Buyer.countDocuments();

    for (let i = 0; i < buyers.length; i++) {
      const item = buyers[i];
      if (!item.name || !item.phone) continue;

      startCount++;
      const patientCode = `PAT-${1000 + startCount}`;
      const buyer = new Buyer({
        patientCode,
        name: item.name,
        phone: item.phone,
        email: item.email || '',
        address: item.address || '',
        medicalHistory: item.medicalHistory || 'No chronic condition noted',
        allergies: item.allergies || 'No Allergies',
        registeredBy: req.user._id
      });
      await buyer.save();
      createdList.push(buyer);
    }

    res.status(201).json({ message: `Successfully imported ${createdList.length} buyers`, buyers: createdList });
  } catch (err) {
    res.status(500).json({ message: 'Failed to import buyers', error: err.message });
  }
};
