const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Buyer = require('../models/Buyer');
const Medicine = require('../models/Medicine');
const Bill = require('../models/Bill');
const Prescription = require('../models/Prescription');
const Supplier = require('../models/Supplier');
const Order = require('../models/Order');
const Settings = require('../models/Settings');
const Notification = require('../models/Notification');

const seedDatabase = async () => {
  try {
    await connectDB();

    console.log('🧹 Clearing existing collections...');
    await User.deleteMany({});
    await Buyer.deleteMany({});
    await Medicine.deleteMany({});
    await Bill.deleteMany({});
    await Prescription.deleteMany({});
    await Supplier.deleteMany({});
    await Order.deleteMany({});
    await Settings.deleteMany({});
    await Notification.deleteMany({});

    console.log('👤 Creating default users...');
    const adminPassword = await bcrypt.hash('admin123', 10);
    const receptionistPassword = await bcrypt.hash('rec123', 10);

    const admin = await User.create({
      name: 'Parvej Alam',
      email: 'admin@lifecare.com',
      phone: '+91 98765 00001',
      passwordHash: adminPassword,
      role: 'admin',
      status: 'active'
    });

    const receptionist = await User.create({
      name: 'Rahul Verma',
      email: 'receptionist@lifecare.com',
      phone: '+91 98765 00002',
      passwordHash: receptionistPassword,
      role: 'receptionist',
      status: 'active'
    });

    console.log('⚙️ Creating default pharmacy settings...');
    await Settings.create({
      pharmacyName: 'Life Care Medical Store',
      address: 'Lotan Bazar, Siddharthnagar, UP, INDIA',
      phone: '+91 98765 43210',
      email: 'contact@lifecarepharmacy.com',
      gstNo: '09AAAAA0000A1Z5',
      taxRatePercent: 5,
      currencySymbol: '₹',
      thermalHeaderNote: 'Parvej Alam (Store Admin) • Certified Pharmacist',
      thermalFooterNote: 'Thank you for choosing Life Care Medical Store! Get well soon.',
      paymentMethods: {
        cash: { enabled: true, instructions: 'Accept cash payments at counter.' },
        upi: { enabled: true, upiId: 'parvejkhan7786king-2@okicici', merchantName: 'Life Care Medical Store' },
        card: { enabled: true, terminalName: 'Pine Labs POS Terminal' },
        onlineGateway: { enabled: false, provider: 'Razorpay', keyId: '', secretKey: '' }
      }
    });

    console.log('💊 Seeding realistic Indian pharmacy medicines...');
    const medicines = await Medicine.create([
      {
        name: 'Limcee Vitamin C Chewable 500mg Tablet',
        genericName: 'Ascorbic Acid 500mg',
        category: 'Vitamins & Supplements',
        rackLocation: 'Rack A-1',
        sku: 'MED-LIM-500',
        batchNumber: 'LMC-2026A',
        quantity: 120,
        lowStockThreshold: 20,
        price: 25.50,
        expiryDate: new Date('2027-12-31')
      },
      {
        name: 'Telmikind 40mg Tablet',
        genericName: 'Telmisartan 40mg',
        category: 'Cardiac & BP',
        rackLocation: 'Rack B-2',
        sku: 'MED-TEL-040',
        batchNumber: 'TLM-2026B',
        quantity: 85,
        lowStockThreshold: 15,
        price: 48.00,
        expiryDate: new Date('2027-08-30')
      },
      {
        name: 'Dolo 650mg Paracetamol',
        genericName: 'Paracetamol 650mg',
        category: 'Analgesics & Antipyretic',
        rackLocation: 'Rack A-3',
        sku: 'MED-DOL-650',
        batchNumber: 'DL-2026C',
        quantity: 12, // Low stock demo!
        lowStockThreshold: 25,
        price: 32.00,
        expiryDate: new Date('2027-05-15')
      },
      {
        name: 'Amoxyclav 625mg Tablet',
        genericName: 'Amoxicillin & Clavulanate Potassium 625mg',
        category: 'Antibiotics',
        rackLocation: 'Rack C-1',
        sku: 'MED-AMX-625',
        batchNumber: 'AMX-2026D',
        quantity: 45,
        lowStockThreshold: 10,
        price: 185.00,
        expiryDate: new Date('2026-11-20')
      },
      {
        name: 'Pan-40 Gastro-Resistant',
        genericName: 'Pantoprazole 40mg',
        category: 'Gastroenterology',
        rackLocation: 'Rack B-1',
        sku: 'MED-PAN-040',
        batchNumber: 'PAN-2026E',
        quantity: 90,
        lowStockThreshold: 15,
        price: 110.00,
        expiryDate: new Date('2028-01-15')
      },
      {
        name: 'Becosules Z Capsules',
        genericName: 'Vitamin B-Complex with Zinc',
        category: 'Vitamins & Supplements',
        rackLocation: 'Rack A-2',
        sku: 'MED-BEC-001',
        batchNumber: 'BCS-2026F',
        quantity: 150,
        lowStockThreshold: 20,
        price: 42.00,
        expiryDate: new Date('2027-10-10')
      },
      {
        name: 'Azithral 500mg Tablet',
        genericName: 'Azithromycin 500mg',
        category: 'Antibiotics',
        rackLocation: 'Rack C-2',
        sku: 'MED-AZI-500',
        batchNumber: 'AZI-2026G',
        quantity: 8, // Low stock demo!
        lowStockThreshold: 15,
        price: 120.00,
        expiryDate: new Date('2026-10-05')
      },
      {
        name: 'Montair LC Tablet',
        genericName: 'Montelukast & Levocetirizine Hydrochloride',
        category: 'Anti-Allergic',
        rackLocation: 'Rack B-3',
        sku: 'MED-MNT-001',
        batchNumber: 'MNT-2026H',
        quantity: 60,
        lowStockThreshold: 10,
        price: 165.00,
        expiryDate: new Date('2027-09-25')
      }
    ]);

    console.log('🏥 Seeding patient buyers...');
    const buyers = await Buyer.create([
      {
        patientCode: 'PAT-1001',
        name: 'Ramesh Kumar',
        phone: '9876543210',
        email: 'ramesh.kumar@gmail.com',
        address: 'Lotan Bazar, Siddharthnagar, UP',
        medicalHistory: 'Hypertension',
        allergies: 'Penicillin Allergy',
        registeredBy: admin._id
      },
      {
        patientCode: 'PAT-1002',
        name: 'Sunita Devi',
        phone: '9812345678',
        email: 'sunita.devi@yahoo.com',
        address: 'Main Market, Siddharthnagar, UP',
        medicalHistory: 'Type 2 Diabetes',
        allergies: 'No Allergies',
        registeredBy: receptionist._id
      },
      {
        patientCode: 'PAT-1003',
        name: 'Amit Shah',
        phone: '9988776655',
        email: 'amit.shah@outlook.com',
        address: 'Station Road, Bansi, UP',
        medicalHistory: 'No chronic condition noted',
        allergies: 'Dust & Pollen',
        registeredBy: admin._id
      }
    ]);

    console.log('🚚 Seeding suppliers...');
    const suppliers = await Supplier.create([
      {
        name: 'Sun Pharma Distributors',
        company: 'Sun Pharmaceutical Industries Ltd',
        phone: '+91 91122 33445',
        email: 'supply@sunpharma.com',
        medicinesSupplied: [medicines[0]._id, medicines[1]._id, medicines[2]._id],
        outstandingAmount: 12500
      },
      {
        name: 'Cipla Healthcare Suppliers',
        company: 'Cipla Ltd North Zone Agency',
        phone: '+91 92233 44556',
        email: 'orders@cipladistributors.com',
        medicinesSupplied: [medicines[3]._id, medicines[4]._id, medicines[5]._id],
        outstandingAmount: 8400
      }
    ]);

    console.log('📜 Seeding sample bills...');
    await Bill.create([
      {
        invoiceNo: 'INV-202616',
        buyer: {
          name: buyers[0].name,
          phone: buyers[0].phone,
          address: buyers[0].address
        },
        buyerRef: buyers[0]._id,
        items: [
          { medicine: medicines[1]._id, name: medicines[1].name, qty: 2, price: medicines[1].price },
          { medicine: medicines[4]._id, name: medicines[4].name, qty: 1, price: medicines[4].price }
        ],
        subtotal: 206,
        taxPercent: 5,
        taxAmount: 10.3,
        netTotal: 216.3,
        paymentMode: 'upi',
        cashier: admin._id
      },
      {
        invoiceNo: 'INV-202617',
        buyer: {
          name: buyers[1].name,
          phone: buyers[1].phone,
          address: buyers[1].address
        },
        buyerRef: buyers[1]._id,
        items: [
          { medicine: medicines[0]._id, name: medicines[0].name, qty: 3, price: medicines[0].price },
          { medicine: medicines[5]._id, name: medicines[5].name, qty: 2, price: medicines[5].price }
        ],
        subtotal: 160.5,
        taxPercent: 5,
        taxAmount: 8.03,
        netTotal: 168.53,
        paymentMode: 'cash',
        cashier: receptionist._id
      }
    ]);

    console.log('🔔 Seeding initial notifications...');
    await Notification.create([
      {
        title: 'Low Stock Warning',
        message: 'Dolo 650mg Paracetamol is down to 12 strips (Threshold: 25).',
        type: 'warning'
      },
      {
        title: 'Critical Stock Alert',
        message: 'Azithral 500mg Tablet is down to 8 strips (Threshold: 15).',
        type: 'danger'
      },
      {
        title: 'System Initialized',
        message: 'Life Care Medical Store database seeded successfully.',
        type: 'success'
      }
    ]);

    console.log('✅ DATABASE SEEDING COMPLETED SUCCESSFULLY!');
    console.log('----------------------------------------------------');
    console.log('🔑 ADMIN DEMO LOGIN:');
    console.log('   Email: admin@lifecare.com');
    console.log('   Password: admin123');
    console.log('----------------------------------------------------');
    console.log('🔑 RECEPTIONIST DEMO LOGIN:');
    console.log('   Email: receptionist@lifecare.com');
    console.log('   Password: rec123');
    console.log('----------------------------------------------------');

    if (process.argv[2] === '--exit') {
      process.exit(0);
    }
  } catch (err) {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
  }
};

if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
