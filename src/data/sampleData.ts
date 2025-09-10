import { Industry } from '../types/hierarchy';

export const industries: Industry[] = [
    {
        id: 'industrial',
        name: 'Industrial Manufacturing',
        types: [
            {
                id: 'metalworks',
                name: 'Metalworks & Fabrication',
                areas: [
                    {
                        id: 'raw_material',
                        name: 'Raw Material Yard',
                        assetCategories: [
                            {
                                id: 'storage',
                                name: 'Storage Systems',
                                assets: [
                                    {
                                        id: 'steel_rack_system',
                                        name: 'Heavy Duty Steel Rack System',
                                        description: 'Industrial cantilever racking system for steel sheet and bar storage, 5-tier, 4m height',
                                        quantity: 8,
                                        condition: 'Good',
                                        goingConcernValue: 12000,
                                        fireSaleValue: 5500,
                                        manufacturer: 'Dexion',
                                        model: 'P90 Cantilever',
                                        serialNumber: 'DX-CR-2019-0842',
                                        purchaseDate: '2019-06-15',
                                        purchasePrice: 18500,
                                        location: 'North side of yard',
                                        images: []
                                    },
                                    {
                                        id: 'pipe_storage_rack',
                                        name: 'Pipe Storage Rack',
                                        description: 'Horizontal pipe storage rack with dividers, galvanized steel construction, 6m length',
                                        quantity: 4,
                                        condition: 'Good',
                                        goingConcernValue: 4800,
                                        fireSaleValue: 2200,
                                        manufacturer: 'Stakrak',
                                        model: 'PSR-600',
                                        serialNumber: 'SR-2020-1142',
                                        purchaseDate: '2020-03-22',
                                        purchasePrice: 7200,
                                        location: 'East wall of yard',
                                        images: []
                                    },
                                    {
                                        id: 'sheet_metal_storage',
                                        name: 'Vertical Sheet Metal Storage',
                                        description: 'Vertical storage system for sheet metal with dividers and safety restraints',
                                        quantity: 3,
                                        condition: 'Excellent',
                                        goingConcernValue: 5400,
                                        fireSaleValue: 2800,
                                        manufacturer: 'Durham',
                                        model: 'VSR-2000',
                                        serialNumber: 'DM-2021-0327',
                                        purchaseDate: '2021-08-10',
                                        purchasePrice: 6300,
                                        location: 'South corner of yard',
                                        images: []
                                    },
                                    {
                                        id: 'pallet_racking',
                                        name: 'Heavy Duty Pallet Racking',
                                        description: 'Industrial pallet racking for boxed materials and components, 3-tier, 3.5m height',
                                        quantity: 12,
                                        condition: 'Good',
                                        goingConcernValue: 9600,
                                        fireSaleValue: 4200,
                                        manufacturer: 'Link 51',
                                        model: 'P51-HD',
                                        serialNumber: 'L51-2018-2245',
                                        purchaseDate: '2018-11-05',
                                        purchasePrice: 14500,
                                        location: 'Central area of yard',
                                        images: []
                                    }
                                ]
                            },
                            {
                                id: 'handling',
                                name: 'Material Handling',
                                assets: [
                                    {
                                        id: 'forklift_diesel',
                                        name: 'Diesel Forklift',
                                        description: '5-ton capacity diesel forklift with extended forks for handling steel beams and pipes',
                                        quantity: 2,
                                        condition: 'Good',
                                        goingConcernValue: 28000,
                                        fireSaleValue: 14500,
                                        manufacturer: 'Hyster',
                                        model: 'H5.0FT',
                                        serialNumber: 'HYS-2019-8842',
                                        purchaseDate: '2019-04-12',
                                        purchasePrice: 42000,
                                        location: 'Main yard entrance',
                                        images: []
                                    },
                                    {
                                        id: 'overhead_crane',
                                        name: 'Overhead Gantry Crane',
                                        description: '10-ton capacity overhead gantry crane with remote control operation, 12m span',
                                        quantity: 1,
                                        condition: 'Excellent',
                                        goingConcernValue: 65000,
                                        fireSaleValue: 32000,
                                        manufacturer: 'Demag',
                                        model: 'EKKE-10',
                                        serialNumber: 'DM-CR-2020-0142',
                                        purchaseDate: '2020-06-28',
                                        purchasePrice: 78000,
                                        location: 'Central yard area',
                                        images: []
                                    },
                                    {
                                        id: 'jib_crane',
                                        name: 'Jib Crane',
                                        description: '2-ton capacity wall-mounted jib crane with 4m reach for loading/unloading',
                                        quantity: 2,
                                        condition: 'Good',
                                        goingConcernValue: 12000,
                                        fireSaleValue: 5800,
                                        manufacturer: 'Street',
                                        model: 'CraneWorks JC-200',
                                        serialNumber: 'ST-JC-2018-0427',
                                        purchaseDate: '2018-09-15',
                                        purchasePrice: 16500,
                                        location: 'East and west walls',
                                        images: []
                                    },
                                    {
                                        id: 'pallet_truck',
                                        name: 'Electric Pallet Truck',
                                        description: '2.5-ton capacity electric pallet truck with extended forks',
                                        quantity: 3,
                                        condition: 'Good',
                                        goingConcernValue: 9600,
                                        fireSaleValue: 4500,
                                        manufacturer: 'Jungheinrich',
                                        model: 'EJE 225',
                                        serialNumber: 'JH-2021-1842',
                                        purchaseDate: '2021-02-10',
                                        purchasePrice: 12000,
                                        location: 'Storage area entrance',
                                        images: []
                                    }
                                ]
                            },
                            {
                                id: 'inventory',
                                name: 'Inventory Management',
                                assets: [
                                    {
                                        id: 'barcode_system',
                                        name: 'Barcode Inventory System',
                                        description: 'Complete barcode scanning and inventory management system with handheld scanners',
                                        quantity: 1,
                                        condition: 'Excellent',
                                        goingConcernValue: 8500,
                                        fireSaleValue: 3800,
                                        manufacturer: 'Zebra',
                                        model: 'Inventory Control Pro',
                                        serialNumber: 'ZB-2021-0427',
                                        purchaseDate: '2021-03-15',
                                        purchasePrice: 12000,
                                        location: 'Yard office',
                                        images: []
                                    },
                                    {
                                        id: 'handheld_scanners',
                                        name: 'Rugged Handheld Scanners',
                                        description: 'Industrial-grade barcode scanners with wireless connectivity and drop protection',
                                        quantity: 5,
                                        condition: 'Good',
                                        goingConcernValue: 3500,
                                        fireSaleValue: 1600,
                                        manufacturer: 'Honeywell',
                                        model: 'Granit 1981i',
                                        serialNumber: 'HW-SC-2021-Series',
                                        purchaseDate: '2021-03-15',
                                        purchasePrice: 4800,
                                        location: 'Yard office',
                                        images: []
                                    },
                                    {
                                        id: 'inventory_software',
                                        name: 'Inventory Management Software',
                                        description: 'Enterprise-level inventory management software with material tracking and reporting',
                                        quantity: 1,
                                        condition: 'Excellent',
                                        goingConcernValue: 12000,
                                        fireSaleValue: 0,
                                        manufacturer: 'Oracle',
                                        model: 'NetSuite Inventory Management',
                                        serialNumber: 'License: NS-INV-2020-8842',
                                        purchaseDate: '2020-01-10',
                                        purchasePrice: 18000,
                                        location: 'Company servers',
                                        images: []
                                    },
                                    {
                                        id: 'label_printers',
                                        name: 'Industrial Label Printers',
                                        description: 'Heavy-duty thermal label printers for inventory tagging and tracking',
                                        quantity: 2,
                                        condition: 'Good',
                                        goingConcernValue: 1800,
                                        fireSaleValue: 800,
                                        manufacturer: 'Brady',
                                        model: 'BBP85',
                                        serialNumber: 'BR-2019-Series',
                                        purchaseDate: '2019-08-22',
                                        purchasePrice: 2400,
                                        location: 'Yard office',
                                        images: []
                                    },
                                    {
                                        id: 'weighing_scales',
                                        name: 'Industrial Platform Scales',
                                        description: 'Heavy-duty platform scales for weighing materials, 2000kg capacity',
                                        quantity: 2,
                                        condition: 'Good',
                                        goingConcernValue: 3600,
                                        fireSaleValue: 1500,
                                        manufacturer: 'Avery Weigh-Tronix',
                                        model: 'ZM505',
                                        serialNumber: 'AW-2018-Series',
                                        purchaseDate: '2018-11-15',
                                        purchasePrice: 5200,
                                        location: 'Receiving area',
                                        images: []
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        id: 'cutting',
                        name: 'Cutting & Shaping Section',
                        assetCategories: [
                            {
                                id: 'cutting',
                                name: 'Cutting Equipment',
                                assets: []
                            },
                            {
                                id: 'forming',
                                name: 'Metal Forming',
                                assets: []
                            },
                            {
                                id: 'tools',
                                name: 'Hand Tools',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'welding',
                        name: 'Welding & Assembly Area',
                        assetCategories: [
                            {
                                id: 'welding',
                                name: 'Welding Equipment',
                                assets: []
                            },
                            {
                                id: 'assembly',
                                name: 'Assembly Tools',
                                assets: []
                            },
                            {
                                id: 'safety',
                                name: 'Safety Equipment',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'surface',
                        name: 'Surface Treatment & Painting',
                        assetCategories: [
                            {
                                id: 'treatment',
                                name: 'Surface Treatment',
                                assets: []
                            },
                            {
                                id: 'painting',
                                name: 'Painting Equipment',
                                assets: []
                            },
                            {
                                id: 'ventilation',
                                name: 'Ventilation Systems',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'quality',
                        name: 'Inspection & Quality Control',
                        assetCategories: [
                            {
                                id: 'measurement',
                                name: 'Measurement Tools',
                                assets: []
                            },
                            {
                                id: 'testing',
                                name: 'Testing Equipment',
                                assets: []
                            },
                            {
                                id: 'inspection',
                                name: 'Inspection Systems',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'logistics',
                        name: 'Loading Dock & Logistics',
                        assetCategories: [
                            {
                                id: 'loading',
                                name: 'Loading Equipment',
                                assets: []
                            },
                            {
                                id: 'transport',
                                name: 'Transport Systems',
                                assets: []
                            },
                            {
                                id: 'tracking',
                                name: 'Tracking Systems',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'office',
                        name: 'Office & Administration',
                        assetCategories: [
                            {
                                id: 'computers',
                                name: 'Computer Systems',
                                assets: []
                            },
                            {
                                id: 'software',
                                name: 'Management Software',
                                assets: []
                            },
                            {
                                id: 'communication',
                                name: 'Communication Equipment',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'break_room',
                        name: 'Staff Break Room',
                        assetCategories: [
                            {
                                id: 'furniture',
                                name: 'Break Room Furniture',
                                assets: []
                            },
                            {
                                id: 'appliances',
                                name: 'Break Room Appliances',
                                assets: []
                            },
                            {
                                id: 'lockers',
                                name: 'Staff Lockers',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'safety',
                        name: 'Safety & Compliance Room',
                        assetCategories: [
                            {
                                id: 'emergency',
                                name: 'Emergency Equipment',
                                assets: []
                            },
                            {
                                id: 'monitoring',
                                name: 'Safety Monitoring',
                                assets: []
                            },
                            {
                                id: 'ppe',
                                name: 'Personal Protection',
                                assets: []
                            }
                        ]
                    }
                ]
            },
            {
                id: 'pharma',
                name: 'Pharmaceutical Production',
                areas: [
                    {
                        id: 'clean_room',
                        name: 'Clean Room',
                        assetCategories: [
                            {
                                id: 'processing',
                                name: 'Processing Equipment',
                                assets: []
                            },
                            {
                                id: 'monitoring',
                                name: 'Environmental Monitoring',
                                assets: []
                            },
                            {
                                id: 'safety',
                                name: 'Safety Equipment',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'lab',
                        name: 'Laboratory',
                        assetCategories: [
                            {
                                id: 'testing',
                                name: 'Testing Equipment',
                                assets: []
                            },
                            {
                                id: 'analysis',
                                name: 'Analysis Instruments',
                                assets: []
                            },
                            {
                                id: 'storage',
                                name: 'Sample Storage',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'packaging',
                        name: 'Packaging',
                        assetCategories: [
                            {
                                id: 'primary',
                                name: 'Primary Packaging',
                                assets: []
                            },
                            {
                                id: 'secondary',
                                name: 'Secondary Packaging',
                                assets: []
                            },
                            {
                                id: 'labeling',
                                name: 'Labeling Systems',
                                assets: []
                            }
                        ]
                    }
                ]
            },
            {
                id: 'electronics',
                name: 'Electronics Assembly',
                areas: [
                    {
                        id: 'assembly',
                        name: 'Assembly Line',
                        assetCategories: [
                            {
                                id: 'smt',
                                name: 'SMT Equipment',
                                assets: []
                            },
                            {
                                id: 'testing',
                                name: 'Testing Systems',
                                assets: []
                            },
                            {
                                id: 'soldering',
                                name: 'Soldering Equipment',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'quality',
                        name: 'Quality Control',
                        assetCategories: [
                            {
                                id: 'inspection',
                                name: 'Inspection Equipment',
                                assets: []
                            },
                            {
                                id: 'testing',
                                name: 'Functional Testing',
                                assets: []
                            },
                            {
                                id: 'calibration',
                                name: 'Calibration Tools',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'storage',
                        name: 'Component Storage',
                        assetCategories: [
                            {
                                id: 'components',
                                name: 'Component Storage',
                                assets: []
                            },
                            {
                                id: 'finished',
                                name: 'Finished Goods',
                                assets: []
                            },
                            {
                                id: 'handling',
                                name: 'Material Handling',
                                assets: []
                            }
                        ]
                    }
                ]
            },
            {
                id: 'automotive',
                name: 'Automobile Manufacturing',
                areas: [
                    {
                        id: 'assembly',
                        name: 'Assembly Line',
                        assetCategories: [
                            {
                                id: 'robotics',
                                name: 'Robotic Systems',
                                assets: []
                            },
                            {
                                id: 'conveyor',
                                name: 'Conveyor Systems',
                                assets: []
                            },
                            {
                                id: 'tools',
                                name: 'Assembly Tools',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'paint',
                        name: 'Paint Shop',
                        assetCategories: [
                            {
                                id: 'booth',
                                name: 'Paint Booths',
                                assets: []
                            },
                            {
                                id: 'drying',
                                name: 'Drying Systems',
                                assets: []
                            },
                            {
                                id: 'ventilation',
                                name: 'Ventilation Systems',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'quality',
                        name: 'Quality Control',
                        assetCategories: [
                            {
                                id: 'testing',
                                name: 'Testing Equipment',
                                assets: []
                            },
                            {
                                id: 'inspection',
                                name: 'Inspection Systems',
                                assets: []
                            },
                            {
                                id: 'diagnostics',
                                name: 'Diagnostic Tools',
                                assets: []
                            }
                        ]
                    }
                ]
            },
            {
                id: 'textile',
                name: 'Textile Factory',
                areas: [
                    {
                        id: 'spinning',
                        name: 'Spinning Area',
                        assetCategories: [
                            {
                                id: 'spinning',
                                name: 'Spinning Machines',
                                assets: []
                            },
                            {
                                id: 'winding',
                                name: 'Winding Equipment',
                                assets: []
                            },
                            {
                                id: 'quality',
                                name: 'Quality Control',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'weaving',
                        name: 'Weaving Section',
                        assetCategories: [
                            {
                                id: 'looms',
                                name: 'Weaving Looms',
                                assets: []
                            },
                            {
                                id: 'warping',
                                name: 'Warping Machines',
                                assets: []
                            },
                            {
                                id: 'inspection',
                                name: 'Fabric Inspection',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'finishing',
                        name: 'Finishing Department',
                        assetCategories: [
                            {
                                id: 'dyeing',
                                name: 'Dyeing Equipment',
                                assets: []
                            },
                            {
                                id: 'printing',
                                name: 'Printing Machines',
                                assets: []
                            },
                            {
                                id: 'treatment',
                                name: 'Treatment Systems',
                                assets: []
                            }
                        ]
                    }
                ]
            },
            {
                id: 'manufacturing',
                name: 'Manufacturing',
                areas: [
                    {
                        id: 'production',
                        name: 'Production Floor',
                        assetCategories: [
                            {
                                id: 'machinery',
                                name: 'Production Machinery',
                                assets: []
                            },
                            {
                                id: 'automation',
                                name: 'Automation Systems',
                                assets: []
                            },
                            {
                                id: 'tools',
                                name: 'Manufacturing Tools',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'quality',
                        name: 'Quality Control',
                        assetCategories: [
                            {
                                id: 'testing',
                                name: 'Testing Equipment',
                                assets: []
                            },
                            {
                                id: 'measurement',
                                name: 'Measurement Tools',
                                assets: []
                            },
                            {
                                id: 'inspection',
                                name: 'Inspection Systems',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'warehouse',
                        name: 'Warehouse',
                        assetCategories: [
                            {
                                id: 'storage',
                                name: 'Storage Systems',
                                assets: []
                            },
                            {
                                id: 'handling',
                                name: 'Material Handling',
                                assets: []
                            },
                            {
                                id: 'inventory',
                                name: 'Inventory Management',
                                assets: []
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 'hospitality',
        name: 'Hospitality',
        types: [
            {
                id: 'hotel',
                name: 'Hotel',
                areas: [
                    {
                        id: 'reception',
                        name: 'Reception',
                        assetCategories: [
                            {
                                id: 'reception_desk',
                                name: 'Reception Desk',
                                assets: [
                                    {
                                        id: 'reception_desk_1',
                                        name: 'Reception Desk',
                                        description: 'Main reception desk for guest check-in and services',
                                        condition: 'Good',
                                        purchaseDate: '2023-01-15',
                                        purchasePrice: 3500,
                                        currentValue: 3000,
                                        location: 'Main Lobby',
                                        longitude: '-0.127758',
                                        latitude: '51.507351',
                                        timestamp: '2025-02-26T17:53:12Z',
                                        manufacturer: 'Office Solutions Pro',
                                        model: 'HD-2000',
                                        serialNumber: 'RD-2023-001',
                                        estimatedGoingConcernValue: 2800,
                                        estimatedFireSaleValue: 1200,
                                    }
                                ]
                            },
                            {
                                id: 'desktop_computer',
                                name: 'Desktop Computer',
                                assets: [
                                    {
                                        id: 'desktop_computer_1',
                                        name: 'Desktop Computer',
                                        description: 'Reception desk computer for guest management',
                                        condition: 'Good',
                                        purchaseDate: '2023-06-15',
                                        purchasePrice: 1500,
                                        currentValue: 1200,
                                        location: 'Reception Desk',
                                        manufacturer: 'TechPro',
                                        model: 'TP-500',
                                        serialNumber: 'PC-2023-234',
                                        estimatedGoingConcernValue: 1100,
                                        estimatedFireSaleValue: 600,
                                        longitude: '-0.127758',
                                        latitude: '51.507351',
                                        timestamp: '2025-02-26T17:53:12Z'
                                    }
                                ]
                            },
                            {
                                id: 'landline_telephone',
                                name: 'Landline Telephone',
                                assets: [
                                    {
                                        id: 'landline_phone_1',
                                        name: 'Landline Telephone',
                                        description: 'Multi-line phone system for reception',
                                        condition: 'Good',
                                        purchaseDate: '2023-06-15',
                                        purchasePrice: 400,
                                        currentValue: 320,
                                        location: 'Reception Desk',
                                        manufacturer: 'CommTech',
                                        model: 'CT-100',
                                        serialNumber: 'TEL-2023-112',
                                        estimatedGoingConcernValue: 300,
                                        estimatedFireSaleValue: 150,
                                    }
                                ]
                            },
                            {
                                id: 'lobby_seating',
                                name: 'Lobby Seating',
                                assets: [
                                    {
                                        id: 'lobby_seating_1',
                                        name: 'Lobby Seating (Sofas & Chairs)',
                                        description: 'Comfortable seating arrangement for lobby area',
                                        condition: 'Good',
                                        purchaseDate: '2023-01-15',
                                        purchasePrice: 5000,
                                        currentValue: 4000,
                                        location: 'Main Lobby',
                                        manufacturer: 'Luxury Furnishings',
                                        model: 'LS-200',
                                        serialNumber: 'LF-2023-001',
                                        estimatedGoingConcernValue: 3800,
                                        estimatedFireSaleValue: 2000,
                                        longitude: '-0.127758',
                                        latitude: '51.507351',
                                        timestamp: '2025-02-26T17:53:12Z'
                                    }
                                ]
                            },
                            {
                                id: 'key_card_machine',
                                name: 'Key Card Machine',
                                assets: [
                                    {
                                        id: 'key_card_machine_1',
                                        name: 'Key Card Machine',
                                        description: 'Electronic key card encoding system',
                                        condition: 'Excellent',
                                        purchaseDate: '2024-03-10',
                                        purchasePrice: 1200,
                                        currentValue: 1100,
                                        location: 'Reception Desk',
                                        manufacturer: 'SecureKey Systems',
                                        model: 'SK-500',
                                        serialNumber: 'KCM-2024-102'
                                    }
                                ]
                            },
                            {
                                id: 'printer_scanner',
                                name: 'Printer & Scanner',
                                assets: [
                                    {
                                        id: 'printer_scanner_1',
                                        name: 'Printer & Scanner',
                                        description: 'All-in-one printing and scanning solution',
                                        condition: 'Good',
                                        purchaseDate: '2023-06-15',
                                        purchasePrice: 800,
                                        currentValue: 640,
                                        location: 'Reception Area',
                                        manufacturer: 'PrintTech',
                                        model: 'PT-2000',
                                        serialNumber: 'PRT-2023-445'
                                    }
                                ]
                            },
                            {
                                id: 'security_camera',
                                name: 'Security Camera System',
                                assets: [
                                    {
                                        id: 'security_cameras_1',
                                        name: 'Security Camera System',
                                        description: 'HD surveillance system for lobby security',
                                        condition: 'Excellent',
                                        purchaseDate: '2024-01-10',
                                        purchasePrice: 3000,
                                        currentValue: 2700,
                                        location: 'Reception Area',
                                        manufacturer: 'SecureView Pro',
                                        model: 'SVP-2000',
                                        serialNumber: 'SEC-2024-078'
                                    }
                                ]
                            },
                            {
                                id: 'pos_terminal',
                                name: 'POS Terminal',
                                assets: [
                                    {
                                        id: 'pos_terminal_1',
                                        name: 'POS Terminal',
                                        description: 'Point of sale system for payments and transactions',
                                        condition: 'Good',
                                        purchaseDate: '2023-06-20',
                                        purchasePrice: 2000,
                                        currentValue: 1600,
                                        location: 'Reception Desk',
                                        manufacturer: 'PayTech Solutions',
                                        model: 'PT-1000',
                                        serialNumber: 'POS-2023-445'
                                    }
                                ]
                            },
                            {
                                id: 'decorative_artwork',
                                name: 'Decorative Artwork',
                                assets: [
                                    {
                                        id: 'decorative_artwork_1',
                                        name: 'Decorative Artwork',
                                        description: 'Collection of artwork for lobby ambiance',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-01-15',
                                        purchasePrice: 2500,
                                        currentValue: 2200,
                                        location: 'Lobby Walls',
                                        manufacturer: 'Art Curation Co',
                                        model: 'Custom',
                                        serialNumber: 'ART-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'brochure_stand',
                                name: 'Brochure Stand',
                                assets: [
                                    {
                                        id: 'brochure_stand_1',
                                        name: 'Brochure Stand',
                                        description: 'Display stand for hotel and local attraction information',
                                        condition: 'Good',
                                        purchaseDate: '2023-02-01',
                                        purchasePrice: 300,
                                        currentValue: 240,
                                        location: 'Lobby Area',
                                        manufacturer: 'Display Solutions',
                                        model: 'BS-100',
                                        serialNumber: 'BS-2023-056'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        id: 'guest_rooms',
                        name: 'Guest Rooms',
                        assetCategories: [
                            {
                                id: 'bed_mattress',
                                name: 'Bed & Mattress',
                                assets: [
                                    {
                                        id: 'bed_mattress_1',
                                        name: 'King Size Bed & Mattress',
                                        description: 'Luxury king size bed with premium mattress',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-01-15',
                                        purchasePrice: 2500,
                                        currentValue: 2000,
                                        location: 'Room 101',
                                        manufacturer: 'LuxuryRest',
                                        model: 'Premium King',
                                        serialNumber: 'BED-2023-101'
                                    }
                                ]
                            },
                            {
                                id: 'bedside_tables',
                                name: 'Bedside Tables',
                                assets: [
                                    {
                                        id: 'bedside_tables_1',
                                        name: 'Bedside Tables (Pair)',
                                        description: 'Matching pair of bedside tables with drawers',
                                        condition: 'Good',
                                        purchaseDate: '2023-01-15',
                                        purchasePrice: 800,
                                        currentValue: 640,
                                        location: 'Room 101',
                                        manufacturer: 'FineWood Furniture',
                                        model: 'Classic Night',
                                        serialNumber: 'BST-2023-101'
                                    }
                                ]
                            },
                            {
                                id: 'wardrobe_closet',
                                name: 'Wardrobe & Closet',
                                assets: [
                                    {
                                        id: 'wardrobe_closet_1',
                                        name: 'Built-in Wardrobe',
                                        description: 'Full-length wardrobe with hanging space and shelves',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-01-15',
                                        purchasePrice: 1500,
                                        currentValue: 1200,
                                        location: 'Room 101',
                                        manufacturer: 'StoragePro',
                                        model: 'Deluxe Wardrobe',
                                        serialNumber: 'WRD-2023-101'
                                    }
                                ]
                            },
                            {
                                id: 'television',
                                name: 'Television',
                                assets: [
                                    {
                                        id: 'television_1',
                                        name: '55" Smart TV',
                                        description: '4K Ultra HD Smart Television with wall mount',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-06-15',
                                        purchasePrice: 1200,
                                        currentValue: 900,
                                        location: 'Room 101',
                                        manufacturer: 'TechVision',
                                        model: 'Smart-55X',
                                        serialNumber: 'TV-2023-101'
                                    }
                                ]
                            },
                            {
                                id: 'mini_fridge',
                                name: 'Mini Fridge',
                                assets: [
                                    {
                                        id: 'mini_fridge_1',
                                        name: 'Mini Refrigerator',
                                        description: 'Compact refrigerator for guest refreshments',
                                        condition: 'Good',
                                        purchaseDate: '2023-06-15',
                                        purchasePrice: 300,
                                        currentValue: 240,
                                        location: 'Room 101',
                                        manufacturer: 'CoolTech',
                                        model: 'Mini-30',
                                        serialNumber: 'MF-2023-101'
                                    }
                                ]
                            },
                            {
                                id: 'writing_desk',
                                name: 'Writing Desk & Chair',
                                assets: [
                                    {
                                        id: 'writing_desk_1',
                                        name: 'Writing Desk with Chair',
                                        description: 'Work desk with ergonomic chair',
                                        condition: 'Good',
                                        purchaseDate: '2023-01-15',
                                        purchasePrice: 700,
                                        currentValue: 560,
                                        location: 'Room 101',
                                        manufacturer: 'OfficeCraft',
                                        model: 'Hotel Desk-100',
                                        serialNumber: 'DSK-2023-101'
                                    }
                                ]
                            },
                            {
                                id: 'luggage_rack',
                                name: 'Luggage Rack',
                                assets: [
                                    {
                                        id: 'luggage_rack_1',
                                        name: 'Folding Luggage Rack',
                                        description: 'Collapsible luggage rack with straps',
                                        condition: 'Good',
                                        purchaseDate: '2023-01-15',
                                        purchasePrice: 150,
                                        currentValue: 120,
                                        location: 'Room 101',
                                        manufacturer: 'HotelSupply',
                                        model: 'LR-200',
                                        serialNumber: 'LGR-2023-101'
                                    }
                                ]
                            },
                            {
                                id: 'room_safe',
                                name: 'Room Safe',
                                assets: [
                                    {
                                        id: 'room_safe_1',
                                        name: 'Electronic Safe',
                                        description: 'Digital safe for guest valuables',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-06-15',
                                        purchasePrice: 400,
                                        currentValue: 320,
                                        location: 'Room 101',
                                        manufacturer: 'SecureGuard',
                                        model: 'Hotel-S100',
                                        serialNumber: 'SAF-2023-101'
                                    }
                                ]
                            },
                            {
                                id: 'curtains_blinds',
                                name: 'Curtains & Blinds',
                                assets: [
                                    {
                                        id: 'curtains_blinds_1',
                                        name: 'Blackout Curtains',
                                        description: 'Full-length blackout curtains with sheers',
                                        condition: 'Good',
                                        purchaseDate: '2023-01-15',
                                        purchasePrice: 600,
                                        currentValue: 480,
                                        location: 'Room 101',
                                        manufacturer: 'ElegantDrapes',
                                        model: 'Blackout-200',
                                        serialNumber: 'CRT-2023-101'
                                    }
                                ]
                            },
                            {
                                id: 'wall_art_mirror',
                                name: 'Wall Art & Mirror',
                                assets: [
                                    {
                                        id: 'wall_art_mirror_1',
                                        name: 'Decorative Mirror and Artwork Set',
                                        description: 'Full-length mirror and coordinated wall art',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-01-15',
                                        purchasePrice: 900,
                                        currentValue: 720,
                                        location: 'Room 101',
                                        manufacturer: 'ArtDecor',
                                        model: 'Hotel Collection',
                                        serialNumber: 'ART-2023-101'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        id: 'kitchen',
                        name: 'Kitchen',
                        assetCategories: [
                            {
                                id: 'commercial_stove',
                                name: 'Commercial Stove & Oven',
                                assets: [
                                    {
                                        id: 'stove_oven_1',
                                        name: 'Commercial Gas Range with Oven',
                                        description: '6-burner professional gas range with convection oven',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-01-15',
                                        purchasePrice: 8500,
                                        currentValue: 7200,
                                        location: 'Main Kitchen',
                                        manufacturer: 'ProChef',
                                        model: 'PCR-6000',
                                        serialNumber: 'STV-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'refrigerator_freezer',
                                name: 'Refrigerator & Freezer',
                                assets: [
                                    {
                                        id: 'fridge_freezer_1',
                                        name: 'Commercial Refrigerator/Freezer Combo',
                                        description: 'Double-door commercial refrigerator and freezer unit',
                                        condition: 'Good',
                                        purchaseDate: '2023-01-15',
                                        purchasePrice: 12000,
                                        currentValue: 10000,
                                        location: 'Main Kitchen',
                                        manufacturer: 'CoolPro',
                                        model: 'CP-2000',
                                        serialNumber: 'FRG-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'dishwasher',
                                name: 'Dishwasher',
                                assets: [
                                    {
                                        id: 'dishwasher_1',
                                        name: 'Commercial Dishwasher',
                                        description: 'High-capacity commercial dishwasher with sanitizing cycle',
                                        condition: 'Good',
                                        purchaseDate: '2023-01-15',
                                        purchasePrice: 6000,
                                        currentValue: 5000,
                                        location: 'Main Kitchen',
                                        manufacturer: 'CleanTech',
                                        model: 'CT-5000',
                                        serialNumber: 'DSH-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'worktables',
                                name: 'Stainless Steel Worktables',
                                assets: [
                                    {
                                        id: 'worktable_1',
                                        name: 'Stainless Steel Prep Tables',
                                        description: 'Heavy-duty stainless steel preparation tables with undershelves',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-01-15',
                                        purchasePrice: 3000,
                                        currentValue: 2500,
                                        location: 'Main Kitchen',
                                        manufacturer: 'WorkStation Pro',
                                        model: 'WSP-800',
                                        serialNumber: 'TBL-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'cooking_utensils',
                                name: 'Cooking Utensils',
                                assets: [
                                    {
                                        id: 'utensils_1',
                                        name: 'Professional Cooking Utensil Set',
                                        description: 'Complete set of professional-grade pots, pans, and knives',
                                        condition: 'Good',
                                        purchaseDate: '2023-01-15',
                                        purchasePrice: 5000,
                                        currentValue: 4000,
                                        location: 'Main Kitchen',
                                        manufacturer: 'ChefGear',
                                        model: 'Professional Set',
                                        serialNumber: 'UTN-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'storage_racks',
                                name: 'Storage Racks & Shelves',
                                assets: [
                                    {
                                        id: 'storage_racks_1',
                                        name: 'Commercial Storage System',
                                        description: 'Heavy-duty shelving and storage rack system',
                                        condition: 'Good',
                                        purchaseDate: '2023-01-15',
                                        purchasePrice: 2500,
                                        currentValue: 2000,
                                        location: 'Main Kitchen',
                                        manufacturer: 'StoragePro',
                                        model: 'SP-1000',
                                        serialNumber: 'RCK-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'food_processor',
                                name: 'Food Processor',
                                assets: [
                                    {
                                        id: 'food_processor_1',
                                        name: 'Commercial Food Processor',
                                        description: 'Heavy-duty food processor with multiple attachments',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-06-15',
                                        purchasePrice: 1800,
                                        currentValue: 1500,
                                        location: 'Main Kitchen',
                                        manufacturer: 'FoodPrep Pro',
                                        model: 'FP-2000',
                                        serialNumber: 'FPR-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'microwave',
                                name: 'Microwave Oven',
                                assets: [
                                    {
                                        id: 'microwave_1',
                                        name: 'Commercial Microwave Oven',
                                        description: 'High-power commercial microwave oven',
                                        condition: 'Good',
                                        purchaseDate: '2023-06-15',
                                        purchasePrice: 1200,
                                        currentValue: 960,
                                        location: 'Main Kitchen',
                                        manufacturer: 'QuickHeat',
                                        model: 'QH-1000',
                                        serialNumber: 'MWO-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'fire_suppression',
                                name: 'Fire Suppression System',
                                assets: [
                                    {
                                        id: 'fire_suppression_1',
                                        name: 'Kitchen Fire Suppression System',
                                        description: 'Automatic fire detection and suppression system',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-01-15',
                                        purchasePrice: 4500,
                                        currentValue: 4000,
                                        location: 'Main Kitchen',
                                        manufacturer: 'FireGuard',
                                        model: 'FG-3000',
                                        serialNumber: 'FSS-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'serving_items',
                                name: 'Serving Trays & Platters',
                                assets: [
                                    {
                                        id: 'serving_items_1',
                                        name: 'Professional Serving Set',
                                        description: 'Complete set of commercial-grade serving trays and platters',
                                        condition: 'Good',
                                        purchaseDate: '2023-01-15',
                                        purchasePrice: 2000,
                                        currentValue: 1600,
                                        location: 'Main Kitchen',
                                        manufacturer: 'ServePro',
                                        model: 'Deluxe Set',
                                        serialNumber: 'SRV-2023-001'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        id: 'storage_room',
                        name: 'Storage Room',
                        assetCategories: [
                            {
                                id: 'shelving_units',
                                name: 'Shelving Units',
                                assets: []
                            },
                            {
                                id: 'spare_linen',
                                name: 'Spare Linen & Towels',
                                assets: []
                            },
                            {
                                id: 'housekeeping_supplies',
                                name: 'Housekeeping Supplies (Mops, Buckets, Cleaning Equipment)',
                                assets: []
                            },
                            {
                                id: 'luggage_carts',
                                name: 'Luggage Storage Carts',
                                assets: []
                            },
                            {
                                id: 'hygiene_supplies',
                                name: 'Toilet Paper & Hygiene Supplies',
                                assets: []
                            },
                            {
                                id: 'extra_furniture',
                                name: 'Extra Furniture (Spare Chairs, Tables)',
                                assets: []
                            },
                            {
                                id: 'emergency_lighting',
                                name: 'Emergency Lighting Equipment',
                                assets: []
                            },
                            {
                                id: 'toolbox',
                                name: 'Toolbox & Repair Kit',
                                assets: []
                            },
                            {
                                id: 'fans_heaters',
                                name: 'Portable Fans & Heaters',
                                assets: []
                            },
                            {
                                id: 'guest_amenities',
                                name: 'Stock of Guest Amenities (Shampoo, Soap in bulk packaging)',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'laundry',
                        name: 'Laundry Facilities',
                        assetCategories: [
                            {
                                id: 'washing_machines',
                                name: 'Industrial Washing Machines',
                                assets: []
                            },
                            {
                                id: 'dryers',
                                name: 'Industrial Dryers',
                                assets: []
                            },
                            {
                                id: 'ironing_stations',
                                name: 'Ironing Stations & Pressing Machines',
                                assets: []
                            },
                            {
                                id: 'laundry_carts',
                                name: 'Laundry Carts',
                                assets: []
                            },
                            {
                                id: 'folding_tables',
                                name: 'Folding Tables',
                                assets: []
                            },
                            {
                                id: 'cleaning_supplies',
                                name: 'Laundry Detergent & Cleaning Supplies',
                                assets: []
                            },
                            {
                                id: 'steamers',
                                name: 'Steamers & Fabric Fresheners',
                                assets: []
                            },
                            {
                                id: 'sorting_system',
                                name: 'Laundry Labeling & Sorting System',
                                assets: []
                            },
                            {
                                id: 'lost_found',
                                name: 'Lost & Found Bins',
                                assets: []
                            },
                            {
                                id: 'clothing_racks',
                                name: 'Clothing Racks for Hanging Items',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'office_admin',
                        name: 'Office & Administration',
                        assetCategories: [
                            {
                                id: 'office_furniture',
                                name: 'Office Desks & Chairs',
                                assets: [
                                    {
                                        id: 'office_set_1',
                                        name: 'Executive Office Set',
                                        description: 'Ergonomic desk and chair set with adjustable height',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-01-15',
                                        purchasePrice: 2500,
                                        currentValue: 2000,
                                        location: 'Admin Office',
                                        manufacturer: 'OfficePro',
                                        model: 'Executive Series',
                                        serialNumber: 'OFF-2023-001'
                                    },
                                    {
                                        id: 'office_set_2',
                                        name: 'Standard Office Set',
                                        description: 'Basic office desk and chair set',
                                        condition: 'Good',
                                        purchaseDate: '2023-06-15',
                                        purchasePrice: 1500,
                                        currentValue: 1200,
                                        location: 'Admin Office',
                                        manufacturer: 'OfficePro',
                                        model: 'Standard Series',
                                        serialNumber: 'OFF-2023-002'
                                    }
                                ]
                            },
                            {
                                id: 'computers_laptops',
                                name: 'Desktop Computers & Laptops',
                                assets: [
                                    {
                                        id: 'computer_set_1',
                                        name: 'Business Computer Set',
                                        description: 'High-performance workstations with dual monitors',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-06-15',
                                        purchasePrice: 6000,
                                        currentValue: 4800,
                                        location: 'Admin Office',
                                        manufacturer: 'TechPro',
                                        model: 'Business Elite',
                                        serialNumber: 'COM-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'file_cabinets',
                                name: 'File Cabinets & Storage',
                                assets: [
                                    {
                                        id: 'filing_system_1',
                                        name: 'Filing Cabinet System',
                                        description: 'Fireproof filing cabinets with secure locks',
                                        condition: 'Good',
                                        purchaseDate: '2023-01-15',
                                        purchasePrice: 1800,
                                        currentValue: 1440,
                                        location: 'Admin Office',
                                        manufacturer: 'StoragePro',
                                        model: 'FC-500',
                                        serialNumber: 'FIL-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'printers_copiers',
                                name: 'Printers & Copiers',
                                assets: [
                                    {
                                        id: 'printer_system_1',
                                        name: 'Multi-Function Printer System',
                                        description: 'High-volume color printer with scanning and faxing',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-06-15',
                                        purchasePrice: 4500,
                                        currentValue: 3600,
                                        location: 'Admin Office',
                                        manufacturer: 'PrintTech',
                                        model: 'PT-3000',
                                        serialNumber: 'PRT-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'shredder_machine',
                                name: 'Shredder Machine',
                                assets: []
                            },
                            {
                                id: 'stationery_supplies',
                                name: 'Stationery Supplies',
                                assets: []
                            },
                            {
                                id: 'whiteboards',
                                name: 'Whiteboards & Planning Boards',
                                assets: []
                            },
                            {
                                id: 'meeting_furniture',
                                name: 'Meeting Table & Chairs',
                                assets: []
                            },
                            {
                                id: 'office_safe',
                                name: 'Safe for Cash & Documents',
                                assets: []
                            },
                            {
                                id: 'networking_equipment',
                                name: 'Wi-Fi Router & Networking Equipment',
                                assets: []
                            },
                            {
                                id: 'surveillance_monitor',
                                name: 'Surveillance Monitor for Security Cameras',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'maintenance_security',
                        name: 'Maintenance & Security',
                        assetCategories: [
                            {
                                id: 'tool_set',
                                name: 'Tool Set & Repair Equipment',
                                assets: [
                                    {
                                        id: 'tool_set_1',
                                        name: 'Professional Tool Set',
                                        description: 'Complete set of professional-grade repair tools',
                                        condition: 'Good',
                                        purchaseDate: '2023-01-15',
                                        purchasePrice: 2000,
                                        currentValue: 1600,
                                        location: 'Maintenance Room',
                                        manufacturer: 'ToolPro',
                                        model: 'TP-500',
                                        serialNumber: 'TLS-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'ladders',
                                name: 'Ladders & Step Stools',
                                assets: [
                                    {
                                        id: 'ladder_set_1',
                                        name: 'Multi-purpose Ladder Set',
                                        description: 'Various sizes of safety-rated ladders and step stools',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-02-01',
                                        purchasePrice: 1500,
                                        currentValue: 1200,
                                        location: 'Maintenance Room',
                                        manufacturer: 'SafetyFirst',
                                        model: 'SF-LAD200',
                                        serialNumber: 'LAD-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'cctv_system',
                                name: 'CCTV Security System',
                                assets: [
                                    {
                                        id: 'cctv_1',
                                        name: 'HD Security Camera System',
                                        description: 'Complete CCTV system with 16 cameras and DVR',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-01-15',
                                        purchasePrice: 5000,
                                        currentValue: 4000,
                                        location: 'Security Office',
                                        manufacturer: 'SecureTech',
                                        model: 'ST-CCTV16',
                                        serialNumber: 'CCTV-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'fire_alarms',
                                name: 'Fire Alarms & Smoke Detectors',
                                assets: [
                                    {
                                        id: 'fire_system_1',
                                        name: 'Building Fire Detection System',
                                        description: 'Integrated fire alarm and smoke detection system',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-01-15',
                                        purchasePrice: 8000,
                                        currentValue: 6400,
                                        location: 'Throughout Building',
                                        manufacturer: 'FireGuard',
                                        model: 'FG-1000',
                                        serialNumber: 'FAS-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'electrical_supplies',
                                name: 'Spare Light Bulbs & Electrical Supplies',
                                assets: [
                                    {
                                        id: 'electrical_stock_1',
                                        name: 'Electrical Maintenance Stock',
                                        description: 'Comprehensive stock of bulbs and electrical supplies',
                                        condition: 'Good',
                                        purchaseDate: '2023-03-01',
                                        purchasePrice: 1200,
                                        currentValue: 960,
                                        location: 'Maintenance Room',
                                        manufacturer: 'Various',
                                        model: 'Mixed',
                                        serialNumber: 'ELS-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'hvac_control',
                                name: 'HVAC Control System',
                                assets: [
                                    {
                                        id: 'hvac_1',
                                        name: 'Building HVAC Controller',
                                        description: 'Central HVAC management and control system',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-01-15',
                                        purchasePrice: 10000,
                                        currentValue: 8000,
                                        location: 'Maintenance Room',
                                        manufacturer: 'ClimatePro',
                                        model: 'CP-2000',
                                        serialNumber: 'HVAC-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'plumbing_kit',
                                name: 'Plumbing Repair Kit',
                                assets: [
                                    {
                                        id: 'plumbing_1',
                                        name: 'Professional Plumbing Kit',
                                        description: 'Complete set of plumbing tools and spare parts',
                                        condition: 'Good',
                                        purchaseDate: '2023-02-15',
                                        purchasePrice: 1500,
                                        currentValue: 1200,
                                        location: 'Maintenance Room',
                                        manufacturer: 'PlumbPro',
                                        model: 'PP-100',
                                        serialNumber: 'PLM-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'key_management',
                                name: 'Key Management System',
                                assets: [
                                    {
                                        id: 'key_system_1',
                                        name: 'Master Key System',
                                        description: 'Electronic key management system with lockboxes',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-01-15',
                                        purchasePrice: 3000,
                                        currentValue: 2400,
                                        location: 'Security Office',
                                        manufacturer: 'KeySecure',
                                        model: 'KS-500',
                                        serialNumber: 'KEY-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'security_radios',
                                name: 'Security Radios & Walkie-Talkies',
                                assets: [
                                    {
                                        id: 'radio_set_1',
                                        name: 'Security Communication Set',
                                        description: 'Set of 10 professional two-way radios with chargers',
                                        condition: 'Good',
                                        purchaseDate: '2023-02-01',
                                        purchasePrice: 2000,
                                        currentValue: 1600,
                                        location: 'Security Office',
                                        manufacturer: 'CommTech',
                                        model: 'CT-100',
                                        serialNumber: 'RAD-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'exit_signs',
                                name: 'Emergency Exit Signs',
                                assets: [
                                    {
                                        id: 'exit_signs_1',
                                        name: 'LED Emergency Exit Signs',
                                        description: 'Battery-backed LED exit signs throughout building',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-01-15',
                                        purchasePrice: 1500,
                                        currentValue: 1200,
                                        location: 'Throughout Building',
                                        manufacturer: 'SafetyLite',
                                        model: 'SL-EXIT',
                                        serialNumber: 'EXT-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'generators',
                                name: 'Portable Generators',
                                assets: [
                                    {
                                        id: 'generator_1',
                                        name: 'Emergency Power Generator',
                                        description: 'Heavy-duty portable backup generator',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-01-15',
                                        purchasePrice: 4000,
                                        currentValue: 3200,
                                        location: 'Maintenance Room',
                                        manufacturer: 'PowerPro',
                                        model: 'PP-5000',
                                        serialNumber: 'GEN-2023-001'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        id: 'staff_break_room',
                        name: 'Staff Break Room',
                        assetCategories: [
                            {
                                id: 'dining_set',
                                name: 'Dining Table & Chairs',
                                assets: [
                                    {
                                        id: 'dining_set_1',
                                        name: 'Break Room Dining Set',
                                        description: 'Large dining table with 8 comfortable chairs',
                                        condition: 'Good',
                                        purchaseDate: '2023-03-15',
                                        purchasePrice: 1200,
                                        currentValue: 960,
                                        location: 'Staff Break Room',
                                        manufacturer: 'ComfortPro',
                                        model: 'BR-8SET',
                                        serialNumber: 'DIN-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'microwave',
                                name: 'Microwave Oven',
                                assets: [
                                    {
                                        id: 'microwave_1',
                                        name: 'Commercial Microwave',
                                        description: 'High-capacity commercial microwave oven',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-04-01',
                                        purchasePrice: 400,
                                        currentValue: 320,
                                        location: 'Staff Break Room',
                                        manufacturer: 'MicroTech',
                                        model: 'MT-2000',
                                        serialNumber: 'MIC-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'refrigerator',
                                name: 'Refrigerator',
                                assets: [
                                    {
                                        id: 'fridge_1',
                                        name: 'Break Room Refrigerator',
                                        description: 'Large capacity staff refrigerator',
                                        condition: 'Good',
                                        purchaseDate: '2023-03-15',
                                        purchasePrice: 800,
                                        currentValue: 640,
                                        location: 'Staff Break Room',
                                        manufacturer: 'CoolPro',
                                        model: 'CP-500',
                                        serialNumber: 'FRG-2023-002'
                                    }
                                ]
                            },
                            {
                                id: 'coffee_machine',
                                name: 'Coffee Machine',
                                assets: [
                                    {
                                        id: 'coffee_1',
                                        name: 'Commercial Coffee Maker',
                                        description: 'Professional grade coffee machine with grinder',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-05-01',
                                        purchasePrice: 1500,
                                        currentValue: 1200,
                                        location: 'Staff Break Room',
                                        manufacturer: 'BrewMaster',
                                        model: 'BM-3000',
                                        serialNumber: 'COF-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'water_dispenser',
                                name: 'Water Dispenser',
                                assets: [
                                    {
                                        id: 'water_1',
                                        name: 'Hot & Cold Water Dispenser',
                                        description: 'Floor standing water dispenser with hot and cold options',
                                        condition: 'Good',
                                        purchaseDate: '2023-03-15',
                                        purchasePrice: 300,
                                        currentValue: 240,
                                        location: 'Staff Break Room',
                                        manufacturer: 'AquaPure',
                                        model: 'AP-100',
                                        serialNumber: 'WAT-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'lockers',
                                name: 'Lockers for Staff Personal Belongings',
                                assets: [
                                    {
                                        id: 'lockers_1',
                                        name: 'Staff Locker System',
                                        description: '20-unit staff locker system with individual locks',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-03-15',
                                        purchasePrice: 2000,
                                        currentValue: 1600,
                                        location: 'Staff Break Room',
                                        manufacturer: 'SecureStore',
                                        model: 'SS-20L',
                                        serialNumber: 'LCK-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'notice_board',
                                name: 'Employee Notice Board',
                                assets: [
                                    {
                                        id: 'board_1',
                                        name: 'Cork Notice Board',
                                        description: 'Large cork bulletin board for employee notices',
                                        condition: 'Good',
                                        purchaseDate: '2023-03-15',
                                        purchasePrice: 150,
                                        currentValue: 120,
                                        location: 'Staff Break Room',
                                        manufacturer: 'OfficePro',
                                        model: 'CB-120',
                                        serialNumber: 'NTB-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'seating',
                                name: 'Comfortable Seating',
                                assets: [
                                    {
                                        id: 'seating_1',
                                        name: 'Break Room Lounge Set',
                                        description: 'Comfortable sofa set with 2 armchairs',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-03-15',
                                        purchasePrice: 2500,
                                        currentValue: 2000,
                                        location: 'Staff Break Room',
                                        manufacturer: 'ComfortPro',
                                        model: 'LS-200',
                                        serialNumber: 'SET-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'first_aid',
                                name: 'First Aid Kit',
                                assets: [
                                    {
                                        id: 'firstaid_1',
                                        name: 'Industrial First Aid Kit',
                                        description: 'Comprehensive first aid kit with wall mount',
                                        condition: 'Good',
                                        purchaseDate: '2023-06-01',
                                        purchasePrice: 200,
                                        currentValue: 160,
                                        location: 'Staff Break Room',
                                        manufacturer: 'SafetyFirst',
                                        model: 'FA-100',
                                        serialNumber: 'FAK-2023-001'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        id: 'laundry_facilities',
                        name: 'Laundry Facilities',
                        assetCategories: [
                            {
                                id: 'washing_machines',
                                name: 'Industrial Washing Machines',
                                assets: [
                                    {
                                        id: 'washer_1',
                                        name: 'Commercial Front-Load Washer',
                                        description: 'High-capacity industrial washing machine with energy-efficient features',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-02-15',
                                        purchasePrice: 5000,
                                        currentValue: 4000,
                                        location: 'Laundry Room',
                                        manufacturer: 'WashPro',
                                        model: 'WP-8000',
                                        serialNumber: 'WSH-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'dryers',
                                name: 'Industrial Dryers',
                                assets: [
                                    {
                                        id: 'dryer_1',
                                        name: 'Commercial Tumble Dryer',
                                        description: 'Heavy-duty industrial dryer with multiple temperature settings',
                                        condition: 'Good',
                                        purchaseDate: '2023-02-15',
                                        purchasePrice: 4500,
                                        currentValue: 3600,
                                        location: 'Laundry Room',
                                        manufacturer: 'DryTech',
                                        model: 'DT-6000',
                                        serialNumber: 'DRY-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'ironing_stations',
                                name: 'Ironing Stations & Pressing Machines',
                                assets: [
                                    {
                                        id: 'press_1',
                                        name: 'Industrial Pressing Station',
                                        description: 'Professional pressing machine with steam function and ironing board',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-03-01',
                                        purchasePrice: 3000,
                                        currentValue: 2400,
                                        location: 'Laundry Room',
                                        manufacturer: 'PressMax',
                                        model: 'PM-2000',
                                        serialNumber: 'PRS-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'laundry_carts',
                                name: 'Laundry Carts',
                                assets: [
                                    {
                                        id: 'cart_1',
                                        name: 'Heavy-Duty Laundry Cart Set',
                                        description: 'Set of 4 industrial-grade laundry carts with wheels',
                                        condition: 'Good',
                                        purchaseDate: '2023-02-15',
                                        purchasePrice: 800,
                                        currentValue: 640,
                                        location: 'Laundry Room',
                                        manufacturer: 'CartPro',
                                        model: 'CP-400',
                                        serialNumber: 'CRT-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'folding_tables',
                                name: 'Folding Tables',
                                assets: [
                                    {
                                        id: 'table_1',
                                        name: 'Industrial Folding Station',
                                        description: 'Stainless steel folding tables with storage shelves',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-02-15',
                                        purchasePrice: 1500,
                                        currentValue: 1200,
                                        location: 'Laundry Room',
                                        manufacturer: 'WorkStation',
                                        model: 'WS-1200',
                                        serialNumber: 'TBL-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'cleaning_supplies',
                                name: 'Laundry Detergent & Cleaning Supplies',
                                assets: [
                                    {
                                        id: 'supplies_1',
                                        name: 'Bulk Laundry Supply Storage',
                                        description: 'Industrial storage system for bulk detergents and supplies',
                                        condition: 'Good',
                                        purchaseDate: '2023-03-15',
                                        purchasePrice: 600,
                                        currentValue: 480,
                                        location: 'Laundry Room',
                                        manufacturer: 'StoragePro',
                                        model: 'SP-500',
                                        serialNumber: 'SUP-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'steamers',
                                name: 'Steamers & Fabric Fresheners',
                                assets: [
                                    {
                                        id: 'steamer_1',
                                        name: 'Commercial Garment Steamer',
                                        description: 'Professional-grade vertical steamer with fabric freshening system',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-03-01',
                                        purchasePrice: 1200,
                                        currentValue: 960,
                                        location: 'Laundry Room',
                                        manufacturer: 'SteamPro',
                                        model: 'SP-1000',
                                        serialNumber: 'STM-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'sorting_system',
                                name: 'Laundry Labeling & Sorting System',
                                assets: [
                                    {
                                        id: 'sorting_1',
                                        name: 'Digital Laundry Management System',
                                        description: 'Computerized labeling and sorting system with barcode scanner',
                                        condition: 'Excellent',
                                        purchaseDate: '2023-02-15',
                                        purchasePrice: 2500,
                                        currentValue: 2000,
                                        location: 'Laundry Room',
                                        manufacturer: 'SortTech',
                                        model: 'ST-2000',
                                        serialNumber: 'SRT-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'lost_found',
                                name: 'Lost & Found Bins',
                                assets: [
                                    {
                                        id: 'bins_1',
                                        name: 'Lost & Found Organization System',
                                        description: 'Organized storage bins with tracking system for lost items',
                                        condition: 'Good',
                                        purchaseDate: '2023-02-15',
                                        purchasePrice: 400,
                                        currentValue: 320,
                                        location: 'Laundry Room',
                                        manufacturer: 'OrganizePro',
                                        model: 'OP-100',
                                        serialNumber: 'BIN-2023-001'
                                    }
                                ]
                            },
                            {
                                id: 'clothing_racks',
                                name: 'Clothing Racks for Hanging Items',
                                assets: [
                                    {
                                        id: 'rack_1',
                                        name: 'Mobile Garment Rack System',
                                        description: 'Set of heavy-duty mobile clothing racks with covers',
                                        condition: 'Good',
                                        purchaseDate: '2023-02-15',
                                        purchasePrice: 800,
                                        currentValue: 640,
                                        location: 'Laundry Room',
                                        manufacturer: 'RackPro',
                                        model: 'RP-300',
                                        serialNumber: 'RCK-2023-001'
                                    }
                                ]
                            }
                        ]
                    },
                ]
            },
            {
                id: 'restaurant',
                name: 'Restaurant',
                areas: [
                    {
                        id: 'dining',
                        name: 'Dining Area',
                        assetCategories: [
                            {
                                id: 'furniture',
                                name: 'Dining Furniture',
                                assets: []
                            },
                            {
                                id: 'service',
                                name: 'Service Equipment',
                                assets: []
                            },
                            {
                                id: 'lighting',
                                name: 'Lighting & Ambiance',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'kitchen',
                        name: 'Kitchen',
                        assetCategories: [
                            {
                                id: 'cooking',
                                name: 'Cooking Equipment',
                                assets: []
                            },
                            {
                                id: 'refrigeration',
                                name: 'Refrigeration Systems',
                                assets: []
                            },
                            {
                                id: 'preparation',
                                name: 'Food Preparation',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'storage',
                        name: 'Storage Room',
                        assetCategories: [
                            {
                                id: 'shelving',
                                name: 'Storage Systems',
                                assets: []
                            },
                            {
                                id: 'inventory',
                                name: 'Inventory Management',
                                assets: []
                            },
                            {
                                id: 'cold_storage',
                                name: 'Cold Storage',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'bar',
                        name: 'Bar Area',
                        assetCategories: [
                            {
                                id: 'bar_equipment',
                                name: 'Bar Equipment',
                                assets: []
                            },
                            {
                                id: 'glassware',
                                name: 'Glassware',
                                assets: []
                            },
                            {
                                id: 'refrigeration',
                                name: 'Bar Refrigeration',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'office',
                        name: 'Office & Administration',
                        assetCategories: [
                            {
                                id: 'office_equipment',
                                name: 'Office Equipment',
                                assets: []
                            },
                            {
                                id: 'pos',
                                name: 'POS Systems',
                                assets: []
                            },
                            {
                                id: 'software',
                                name: 'Management Software',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'break_room',
                        name: 'Staff Break Room',
                        assetCategories: [
                            {
                                id: 'furniture',
                                name: 'Break Room Furniture',
                                assets: []
                            },
                            {
                                id: 'appliances',
                                name: 'Break Room Appliances',
                                assets: []
                            },
                            {
                                id: 'lockers',
                                name: 'Staff Lockers',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'restrooms',
                        name: 'Restrooms',
                        assetCategories: [
                            {
                                id: 'fixtures',
                                name: 'Bathroom Fixtures',
                                assets: []
                            },
                            {
                                id: 'accessories',
                                name: 'Bathroom Accessories',
                                assets: []
                            },
                            {
                                id: 'cleaning',
                                name: 'Cleaning Equipment',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'outdoor',
                        name: 'Outdoor Seating',
                        assetCategories: [
                            {
                                id: 'furniture',
                                name: 'Outdoor Furniture',
                                assets: []
                            },
                            {
                                id: 'shading',
                                name: 'Weather Protection',
                                assets: []
                            },
                            {
                                id: 'heating',
                                name: 'Outdoor Heating',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'delivery',
                        name: 'Delivery & Takeaway Area',
                        assetCategories: [
                            {
                                id: 'packaging',
                                name: 'Packaging Equipment',
                                assets: []
                            },
                            {
                                id: 'heating',
                                name: 'Food Warming Equipment',
                                assets: []
                            },
                            {
                                id: 'order_management',
                                name: 'Order Management Systems',
                                assets: []
                            }
                        ]
                    }
                ]
            },
            {
                id: 'cafe',
                name: 'Café',
                areas: [
                    {
                        id: 'counter',
                        name: 'Serving Counter',
                        assetCategories: [
                            {
                                id: 'coffee_equipment',
                                name: 'Coffee Equipment',
                                assets: []
                            },
                            {
                                id: 'display',
                                name: 'Food Display',
                                assets: []
                            },
                            {
                                id: 'pos',
                                name: 'POS System',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'seating',
                        name: 'Seating Area',
                        assetCategories: [
                            {
                                id: 'furniture',
                                name: 'Café Furniture',
                                assets: []
                            },
                            {
                                id: 'lighting',
                                name: 'Lighting & Ambiance',
                                assets: []
                            },
                            {
                                id: 'decor',
                                name: 'Décor & Art',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'kitchen',
                        name: 'Kitchen',
                        assetCategories: [
                            {
                                id: 'cooking',
                                name: 'Cooking Equipment',
                                assets: []
                            },
                            {
                                id: 'preparation',
                                name: 'Food Preparation',
                                assets: []
                            },
                            {
                                id: 'dishwashing',
                                name: 'Dishwashing Equipment',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'storage',
                        name: 'Storage Room',
                        assetCategories: [
                            {
                                id: 'shelving',
                                name: 'Storage Systems',
                                assets: []
                            },
                            {
                                id: 'refrigeration',
                                name: 'Cold Storage',
                                assets: []
                            },
                            {
                                id: 'inventory',
                                name: 'Inventory Management',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'office',
                        name: 'Office & Administration',
                        assetCategories: [
                            {
                                id: 'office_equipment',
                                name: 'Office Equipment',
                                assets: []
                            },
                            {
                                id: 'software',
                                name: 'Management Software',
                                assets: []
                            },
                            {
                                id: 'security',
                                name: 'Security Systems',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'restrooms',
                        name: 'Restrooms',
                        assetCategories: [
                            {
                                id: 'fixtures',
                                name: 'Bathroom Fixtures',
                                assets: []
                            },
                            {
                                id: 'accessories',
                                name: 'Bathroom Accessories',
                                assets: []
                            },
                            {
                                id: 'cleaning',
                                name: 'Cleaning Equipment',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'break_room',
                        name: 'Staff Break Room',
                        assetCategories: [
                            {
                                id: 'furniture',
                                name: 'Break Room Furniture',
                                assets: []
                            },
                            {
                                id: 'appliances',
                                name: 'Break Room Appliances',
                                assets: []
                            },
                            {
                                id: 'lockers',
                                name: 'Staff Lockers',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'outdoor',
                        name: 'Outdoor Seating',
                        assetCategories: [
                            {
                                id: 'furniture',
                                name: 'Outdoor Furniture',
                                assets: []
                            },
                            {
                                id: 'weather',
                                name: 'Weather Protection',
                                assets: []
                            },
                            {
                                id: 'lighting',
                                name: 'Outdoor Lighting',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'waste',
                        name: 'Waste Management Area',
                        assetCategories: [
                            {
                                id: 'bins',
                                name: 'Waste Bins',
                                assets: []
                            },
                            {
                                id: 'recycling',
                                name: 'Recycling Equipment',
                                assets: []
                            },
                            {
                                id: 'cleaning',
                                name: 'Cleaning Equipment',
                                assets: []
                            }
                        ]
                    }
                ]
            },
            {
                id: 'bar',
                name: 'Bar',
                areas: [
                    {
                        id: 'main_bar',
                        name: 'Main Bar Area',
                        assetCategories: [
                            {
                                id: 'bar_equipment',
                                name: 'Bar Equipment',
                                assets: []
                            },
                            {
                                id: 'refrigeration',
                                name: 'Bar Refrigeration',
                                assets: []
                            },
                            {
                                id: 'glassware',
                                name: 'Glassware & Accessories',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'seating',
                        name: 'Seating Area',
                        assetCategories: [
                            {
                                id: 'furniture',
                                name: 'Bar Furniture',
                                assets: []
                            },
                            {
                                id: 'lighting',
                                name: 'Lighting & Ambiance',
                                assets: []
                            },
                            {
                                id: 'entertainment',
                                name: 'Entertainment Systems',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'storage',
                        name: 'Storage & Stock Room',
                        assetCategories: [
                            {
                                id: 'shelving',
                                name: 'Storage Systems',
                                assets: []
                            },
                            {
                                id: 'inventory',
                                name: 'Stock Management',
                                assets: []
                            },
                            {
                                id: 'cold_storage',
                                name: 'Cold Storage',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'terrace',
                        name: 'Outdoor Terrace',
                        assetCategories: [
                            {
                                id: 'furniture',
                                name: 'Outdoor Furniture',
                                assets: []
                            },
                            {
                                id: 'weather',
                                name: 'Weather Protection',
                                assets: []
                            },
                            {
                                id: 'lighting',
                                name: 'Outdoor Lighting',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'vip',
                        name: 'VIP Section',
                        assetCategories: [
                            {
                                id: 'furniture',
                                name: 'Premium Furniture',
                                assets: []
                            },
                            {
                                id: 'service',
                                name: 'VIP Service Equipment',
                                assets: []
                            },
                            {
                                id: 'entertainment',
                                name: 'Premium Entertainment',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'restrooms',
                        name: 'Restrooms',
                        assetCategories: [
                            {
                                id: 'fixtures',
                                name: 'Bathroom Fixtures',
                                assets: []
                            },
                            {
                                id: 'accessories',
                                name: 'Bathroom Accessories',
                                assets: []
                            },
                            {
                                id: 'cleaning',
                                name: 'Cleaning Equipment',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'office',
                        name: 'Office & Administration',
                        assetCategories: [
                            {
                                id: 'office_equipment',
                                name: 'Office Equipment',
                                assets: []
                            },
                            {
                                id: 'pos',
                                name: 'POS Systems',
                                assets: []
                            },
                            {
                                id: 'software',
                                name: 'Management Software',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'break_room',
                        name: 'Staff Break Room',
                        assetCategories: [
                            {
                                id: 'furniture',
                                name: 'Break Room Furniture',
                                assets: []
                            },
                            {
                                id: 'appliances',
                                name: 'Break Room Appliances',
                                assets: []
                            },
                            {
                                id: 'lockers',
                                name: 'Staff Lockers',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'security',
                        name: 'Security Booth',
                        assetCategories: [
                            {
                                id: 'monitoring',
                                name: 'Monitoring Systems',
                                assets: []
                            },
                            {
                                id: 'communication',
                                name: 'Communication Equipment',
                                assets: []
                            },
                            {
                                id: 'safety',
                                name: 'Safety Equipment',
                                assets: []
                            }
                        ]
                    }
                ]
            },
            {
                id: 'resort',
                name: 'Resort',
                areas: [
                    {
                        id: 'lobby',
                        name: 'Lobby & Reception',
                        assetCategories: [
                            {
                                id: 'front_desk',
                                name: 'Front Desk Equipment',
                                assets: []
                            },
                            {
                                id: 'furniture',
                                name: 'Lobby Furniture',
                                assets: []
                            },
                            {
                                id: 'concierge',
                                name: 'Concierge Services',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'rooms',
                        name: 'Guest Villas or Rooms',
                        assetCategories: [
                            {
                                id: 'furniture',
                                name: 'Room Furniture',
                                assets: []
                            },
                            {
                                id: 'amenities',
                                name: 'Room Amenities',
                                assets: []
                            },
                            {
                                id: 'entertainment',
                                name: 'Entertainment Systems',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'dining',
                        name: 'Restaurants & Dining Areas',
                        assetCategories: [
                            {
                                id: 'kitchen',
                                name: 'Kitchen Equipment',
                                assets: []
                            },
                            {
                                id: 'furniture',
                                name: 'Dining Furniture',
                                assets: []
                            },
                            {
                                id: 'service',
                                name: 'Service Equipment',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'pool_spa',
                        name: 'Swimming Pool & Spa Facilities',
                        assetCategories: [
                            {
                                id: 'pool',
                                name: 'Pool Equipment',
                                assets: []
                            },
                            {
                                id: 'spa',
                                name: 'Spa Equipment',
                                assets: []
                            },
                            {
                                id: 'furniture',
                                name: 'Pool Furniture',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'gym',
                        name: 'Gym & Wellness Center',
                        assetCategories: [
                            {
                                id: 'equipment',
                                name: 'Fitness Equipment',
                                assets: []
                            },
                            {
                                id: 'wellness',
                                name: 'Wellness Equipment',
                                assets: []
                            },
                            {
                                id: 'monitoring',
                                name: 'Health Monitoring',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'events',
                        name: 'Event & Conference Spaces',
                        assetCategories: [
                            {
                                id: 'furniture',
                                name: 'Conference Furniture',
                                assets: []
                            },
                            {
                                id: 'av',
                                name: 'Audio/Visual Equipment',
                                assets: []
                            },
                            {
                                id: 'catering',
                                name: 'Catering Equipment',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'laundry',
                        name: 'Laundry & Housekeeping',
                        assetCategories: [
                            {
                                id: 'washing',
                                name: 'Laundry Equipment',
                                assets: []
                            },
                            {
                                id: 'cleaning',
                                name: 'Cleaning Equipment',
                                assets: []
                            },
                            {
                                id: 'carts',
                                name: 'Housekeeping Carts',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'offices',
                        name: 'Staff Offices',
                        assetCategories: [
                            {
                                id: 'furniture',
                                name: 'Office Furniture',
                                assets: []
                            },
                            {
                                id: 'equipment',
                                name: 'Office Equipment',
                                assets: []
                            },
                            {
                                id: 'software',
                                name: 'Management Software',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'security',
                        name: 'Security & Maintenance',
                        assetCategories: [
                            {
                                id: 'security',
                                name: 'Security Systems',
                                assets: []
                            },
                            {
                                id: 'maintenance',
                                name: 'Maintenance Equipment',
                                assets: []
                            },
                            {
                                id: 'monitoring',
                                name: 'Facility Monitoring',
                                assets: []
                            }
                        ]
                    }
                ]
            },
            {
                id: 'catering',
                name: 'Catering Service',
                areas: [
                    {
                        id: 'prep',
                        name: 'Food Preparation Area',
                        assetCategories: [
                            {
                                id: 'prep_equipment',
                                name: 'Preparation Equipment',
                                assets: []
                            },
                            {
                                id: 'cooking',
                                name: 'Cooking Equipment',
                                assets: []
                            },
                            {
                                id: 'safety',
                                name: 'Food Safety Equipment',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'storage',
                        name: 'Storage & Refrigeration',
                        assetCategories: [
                            {
                                id: 'cold_storage',
                                name: 'Cold Storage Units',
                                assets: []
                            },
                            {
                                id: 'dry_storage',
                                name: 'Dry Storage Systems',
                                assets: []
                            },
                            {
                                id: 'inventory',
                                name: 'Inventory Management',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'packing',
                        name: 'Packing & Dispatch Area',
                        assetCategories: [
                            {
                                id: 'packaging',
                                name: 'Packaging Equipment',
                                assets: []
                            },
                            {
                                id: 'labeling',
                                name: 'Labeling Systems',
                                assets: []
                            },
                            {
                                id: 'transport',
                                name: 'Transport Equipment',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'delivery',
                        name: 'Delivery Vehicle Bay',
                        assetCategories: [
                            {
                                id: 'vehicles',
                                name: 'Delivery Vehicles',
                                assets: []
                            },
                            {
                                id: 'loading',
                                name: 'Loading Equipment',
                                assets: []
                            },
                            {
                                id: 'tracking',
                                name: 'Vehicle Tracking',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'admin',
                        name: 'Administration Office',
                        assetCategories: [
                            {
                                id: 'office',
                                name: 'Office Equipment',
                                assets: []
                            },
                            {
                                id: 'software',
                                name: 'Management Software',
                                assets: []
                            },
                            {
                                id: 'communication',
                                name: 'Communication Systems',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'break_room',
                        name: 'Staff Break Room',
                        assetCategories: [
                            {
                                id: 'furniture',
                                name: 'Break Room Furniture',
                                assets: []
                            },
                            {
                                id: 'appliances',
                                name: 'Break Room Appliances',
                                assets: []
                            },
                            {
                                id: 'lockers',
                                name: 'Staff Lockers',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'order',
                        name: 'Order Processing & Customer Area',
                        assetCategories: [
                            {
                                id: 'pos',
                                name: 'POS Systems',
                                assets: []
                            },
                            {
                                id: 'display',
                                name: 'Display Equipment',
                                assets: []
                            },
                            {
                                id: 'service',
                                name: 'Customer Service Equipment',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'kitchen',
                        name: 'Kitchen',
                        assetCategories: [
                            {
                                id: 'cooking',
                                name: 'Industrial Cooking Equipment',
                                assets: []
                            },
                            {
                                id: 'ventilation',
                                name: 'Ventilation Systems',
                                assets: []
                            },
                            {
                                id: 'monitoring',
                                name: 'Temperature Monitoring',
                                assets: []
                            }
                        ]
                    },
                    {
                        id: 'cleaning',
                        name: 'Equipment Cleaning Station',
                        assetCategories: [
                            {
                                id: 'washing',
                                name: 'Washing Equipment',
                                assets: []
                            },
                            {
                                id: 'sanitizing',
                                name: 'Sanitizing Systems',
                                assets: []
                            },
                            {
                                id: 'storage',
                                name: 'Clean Equipment Storage',
                                assets: []
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 'construction_engineering',
        name: 'Construction & Engineering',
        types: [
            {
                id: 'infrastructure_development',
                name: 'Infrastructure Development Firm',
                areas: []
            },
            {
                id: 'equipment_rental',
                name: 'Heavy Equipment Rental',
                areas: []
            },
            {
                id: 'building_materials',
                name: 'Building Materials Supplier',
                areas: []
            },
            {
                id: 'construction_company',
                name: 'Construction Company',
                areas: []
            },
            {
                id: 'architectural_practice',
                name: 'Architectural Practice',
                areas: []
            },
            {
                id: 'civil_engineering',
                name: 'Civil Engineering Firm',
                areas: []
            }
        ]
    },
    {
        id: 'retail',
        name: 'Retail',
        types: [
            {
                id: 'convenience_store',
                name: 'Convenience Store',
                areas: []
            },
            {
                id: 'furniture_store',
                name: 'Furniture Store',
                areas: []
            },
            {
                id: 'pharmacy',
                name: 'Pharmacy',
                areas: []
            },
            {
                id: 'electronics_store',
                name: 'Electronics Store',
                areas: []
            },
            {
                id: 'clothing_store',
                name: 'Clothing Store',
                areas: []
            },
            {
                id: 'supermarket',
                name: 'Supermarket',
                areas: []
            }
        ]
    },
    {
        id: 'technology',
        name: 'Technology',
        types: [
            {
                id: 'ai_ml_lab',
                name: 'AI & Machine Learning Research Lab',
                areas: []
            },
            {
                id: 'telecom_provider',
                name: 'Telecommunications Provider',
                areas: []
            },
            {
                id: 'ecommerce',
                name: 'E-Commerce Business',
                areas: []
            },
            {
                id: 'data_center',
                name: 'Data Center',
                areas: []
            },
            {
                id: 'it_consultancy',
                name: 'IT Consultancy',
                areas: []
            },
            {
                id: 'software_development',
                name: 'Software Development Firm',
                areas: []
            }
        ]
    },
    {
        id: 'healthcare',
        name: 'Healthcare',
        types: [
            {
                id: 'nursing_home',
                name: 'Nursing Home',
                areas: []
            },
            {
                id: 'physiotherapy_center',
                name: 'Physiotherapy Center',
                areas: []
            },
            {
                id: 'diagnostic_laboratory',
                name: 'Diagnostic Laboratory',
                areas: []
            },
            {
                id: 'healthcare_pharmacy',
                name: 'Pharmacy',
                areas: []
            },
            {
                id: 'dental_practice',
                name: 'Dental Practice',
                areas: []
            },
            {
                id: 'private_clinic',
                name: 'Private Clinic',
                areas: []
            }
        ]
    }
];
