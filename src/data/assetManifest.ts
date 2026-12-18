// Auto-generated verified OEM photography manifest
// External OEM photography marked 'development-only-unreviewed' for attribution and licensing review prior to commercial redistribution.

export interface VehicleAngleAsset {
  angle: string;
  localPath: string;
  sourceUrl: string;
  width: number;
  height: number;
}

export interface VehicleAssetRecord {
  slug: string;
  oemId: string;
  oemName: string;
  name: string;
  status: 'acquired' | 'unavailable-fallback';
  licenseStatus: 'development-only-unreviewed' | 'typographic-plate-fallback';
  localPath: string | null;
  sourceUrl: string;
  width: number | null;
  height: number | null;
  angles: VehicleAngleAsset[];
  note?: string;
}

export interface HeroAssetRecord {
  id: string;
  localPath: string;
  title: string;
  oemName: string;
  sourceUrl: string;
  licenseStatus: 'development-only-unreviewed';
}

export const HERO_ASSETS: HeroAssetRecord[] = [
  {
    id: 'hero-cyberster-night',
    localPath: '/hero/hero-cyberster-night.webp',
    title: 'JSW MG Cyberster Studio Night Profile',
    oemName: 'JSW MG Motor India',
    sourceUrl: 'https://www.mgmotor.co.in/',
    licenseStatus: 'development-only-unreviewed',
  },
  {
    id: 'hero-cyberster-day',
    localPath: '/hero/hero-cyberster-day.webp',
    title: 'JSW MG Cyberster Roadster Exterior',
    oemName: 'JSW MG Motor India',
    sourceUrl: 'https://www.mgmotor.co.in/',
    licenseStatus: 'development-only-unreviewed',
  },
  {
    id: 'hero-mahindra-xev',
    localPath: '/hero/hero-mahindra-xev.webp',
    title: 'Mahindra Born-Electric INGLO Architecture',
    oemName: 'Mahindra Electric SUV',
    sourceUrl: 'https://www.mahindraelectricsuv.com/',
    licenseStatus: 'development-only-unreviewed',
  },
  {
    id: 'hero-mahindra-be6',
    localPath: '/hero/hero-mahindra-be6.webp',
    title: 'Mahindra BE 6 Electric SUV',
    oemName: 'Mahindra Electric SUV',
    sourceUrl: 'https://www.mahindraelectricsuv.com/',
    licenseStatus: 'development-only-unreviewed',
  },
  {
    id: 'hero-toyota-hyryder',
    localPath: '/hero/hero-toyota-hyryder.webp',
    title: 'Toyota Urban Cruiser Hyryder Strong Hybrid',
    oemName: 'Toyota Kirloskar Motor',
    sourceUrl: 'https://www.toyotabharat.com/showroom/urbancruiser-hyryder/',
    licenseStatus: 'development-only-unreviewed',
  },
  {
    id: 'hero-toyota-ebella',
    localPath: '/hero/hero-toyota-ebella.webp',
    title: 'Toyota Urban Cruiser Ebella BEV',
    oemName: 'Toyota Kirloskar Motor',
    sourceUrl: 'https://www.toyotabharat.com/showroom/urbancruiser-ebella/',
    licenseStatus: 'development-only-unreviewed',
  },
];

export const VEHICLE_ASSET_MANIFEST: Record<string, VehicleAssetRecord> = {
  "s-presso": {
    "slug": "s-presso",
    "oemId": "maruti",
    "oemName": "Maruti Suzuki",
    "name": "S-Presso",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/s-presso.webp",
    "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:5a2c6b69-705c-4146-9d51-0812d9a2232c/as/spresso_web_2000x1176.png?width=1280",
    "width": 1200,
    "height": 706,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/s-presso/front.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:947336d8-6dc8-4572-a0b9-8c0d0ebf80e8/as/Headlight_Desktop.png?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "interior",
        "localPath": "/cars/s-presso/interior.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:8cb26c0e-4ba1-4d93-8156-388e761bdef9/as/Bootspace_image_desk.png?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/s-presso/lifestyle.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:747221d5-530c-4421-976c-12b9e9137e94/as/smartplay_desk_image.png?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "rear",
        "localPath": "/cars/s-presso/rear.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:47c4bf21-3577-4dbf-baa9-91880dcaa87c/as/Taillight_Desktop.png?width=1280",
        "width": 1280,
        "height": 720
      }
    ]
  },
  "alto-k10": {
    "slug": "alto-k10",
    "oemId": "maruti",
    "oemName": "Maruti Suzuki",
    "name": "Alto K10",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/alto-k10.webp",
    "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:17671701-80a4-42fa-a1f1-b3425350e910/as/TVC-Banner_desktop_2000x1171.jpg?width=1280",
    "width": 1280,
    "height": 750,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/alto-k10/front.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:125c9cd0-f9b7-4d2b-af84-601fa433f20a/as/Wheel_Desk.png?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/alto-k10/lifestyle.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:0ffed74a-ed9d-43be-ab9a-f337d30e166a/as/Centre_desk.png?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "rear",
        "localPath": "/cars/alto-k10/rear.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:17671701-80a4-42fa-a1f1-b3425350e910/as/TVC-Banner_desktop_2000x1171.jpg?width=1280",
        "width": 1280,
        "height": 750
      },
      {
        "angle": "side",
        "localPath": "/cars/alto-k10/side.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:15850ca3-7136-4adc-a72a-d3e49ae527ca/as/8_sec_desktop.png?width=1280",
        "width": 1280,
        "height": 720
      }
    ]
  },
  "celerio": {
    "slug": "celerio",
    "oemId": "maruti",
    "oemName": "Maruti Suzuki",
    "name": "Celerio",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/celerio.webp",
    "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:870aed4c-aed2-484f-aa29-974b8f1218d7/as/Variant-Banner-Variant-2000-1124.png?width=1280",
    "width": 1200,
    "height": 674,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/celerio/front.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:41363518-8659-4d9f-befb-035e6a092e1a/as/CELERIO_Hill-hold_desk_2000x1348.png?width=1280",
        "width": 1280,
        "height": 864
      },
      {
        "angle": "interior",
        "localPath": "/cars/celerio/interior.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:e6dcbd36-c91b-44a0-90ce-63f6892c7d24/as/Interior-CELERIO-airbag_Desktop.png?width=1280",
        "width": 1280,
        "height": 854
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/celerio/lifestyle.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:22186380-c98e-41d9-8468-63f5de1ff397/as/celerio_smart-play-pro_desktop.png?width=1280",
        "width": 1280,
        "height": 864
      },
      {
        "angle": "side",
        "localPath": "/cars/celerio/side.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:4db0e9a6-444d-4c4e-9a7f-7c79bde753d0/as/CELERIO_ABS_desk_2000x1348.png?width=1280",
        "width": 1280,
        "height": 864
      }
    ]
  },
  "wagon-r": {
    "slug": "wagon-r",
    "oemId": "maruti",
    "oemName": "Maruti Suzuki",
    "name": "Wagon R",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/wagon-r.webp",
    "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:3f1bf86a-b7dc-4ab5-8f37-1da08995170d/as/wagenr_Variant-Banner_2000x1124.jpg?width=1280",
    "width": 1200,
    "height": 674,
    "angles": [
      {
        "angle": "dashboard",
        "localPath": "/cars/wagon-r/dashboard.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:182d44b3-1531-48fc-8982-cbc11c2eda65/as/Steering_desk.png?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "front",
        "localPath": "/cars/wagon-r/front.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:340a1a35-6001-40ac-a600-cc91c19adcf3/as/wheel_desk.png?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "interior",
        "localPath": "/cars/wagon-r/interior.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:240f8942-5bbc-4710-bf97-1780c66add5e/as/Bootspace_desk.png?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/wagon-r/lifestyle.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:31054009-023f-423f-a2c0-55e2dbd03b3c/as/WagonR_Safety_ABS-with-EBD_Desktop_BAB.png?width=1280",
        "width": 1280,
        "height": 864
      }
    ]
  },
  "swift": {
    "slug": "swift",
    "oemId": "maruti",
    "oemName": "Maruti Suzuki",
    "name": "Swift",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/swift.webp",
    "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:c2ff0707-c5d5-4603-9f95-e421dd691677/as/Swift_Variant-Banner_Desktop-2000x1124.png?width=1280",
    "width": 1280,
    "height": 720,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/swift/front.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:2f427e68-d501-4eda-b1a1-e18db40d9add/as/Ar_Pk_Suzuki_Swift_2024_AGS_V-1-2000x1348-tech.png?width=1280",
        "width": 1280,
        "height": 864
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/swift/lifestyle.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:c2ff0707-c5d5-4603-9f95-e421dd691677/as/Swift_Variant-Banner_Desktop-2000x1124.png?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "rear",
        "localPath": "/cars/swift/rear.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:32eca14a-3c99-4d68-9056-57c4bb6f8234/as/AR-AM-Swift-SMP-OP02-SHOT-2024-v4.jpg?width=1280",
        "width": 1280,
        "height": 854
      },
      {
        "angle": "side",
        "localPath": "/cars/swift/side.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:2f80eefe-6d9e-4db9-a0b0-b3d0f03e7362/as/AR_PK_SUZUKI_SWIFT_ISOFIX_v-1-2000x1348.png?width=1280",
        "width": 1280,
        "height": 864
      }
    ]
  },
  "baleno": {
    "slug": "baleno",
    "oemId": "maruti",
    "oemName": "Maruti Suzuki",
    "name": "Baleno",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/baleno.webp",
    "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:cf19fb2c-73b8-4a25-a8cb-70c1f97e6c63/as/Suzuki_Baleno_3-4th-(Co-Dr)-Low-Angle_left_CMYK.png?width=1280",
    "width": 591,
    "height": 277,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/baleno/front.webp",
        "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:398cfee1-0f7a-4552-ad2c-b9e401acd921/as/nb-desktop-airbags.png?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/baleno/lifestyle.webp",
        "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:1913639e-3e9f-4b8b-9a32-1c552ae5e295/as/Mid-desktop.png?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "rear",
        "localPath": "/cars/baleno/rear.webp",
        "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:99c93621-2420-48e2-b00c-580ee592f5f7/as/360-view-desktop.png?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "side",
        "localPath": "/cars/baleno/side.webp",
        "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:8a6cf3b8-461e-4f5d-99b7-171b71b7d6fa/as/nb-desktop-cruise.png?width=1280",
        "width": 1280,
        "height": 720
      }
    ]
  },
  "dzire": {
    "slug": "dzire",
    "oemId": "maruti",
    "oemName": "Maruti Suzuki",
    "name": "Dzire",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/dzire.webp",
    "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:d25a3965-3e92-433b-b274-079cab94dadb/as/Dzire_desk-Varient_2000x1171.png?width=1280",
    "width": 1280,
    "height": 750,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/dzire/front.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:528c5c2b-4d2b-440c-b287-720983416144/as/Dzire_Desktop_Image_Front_02.png?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/dzire/lifestyle.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:6c7c1eab-e2cc-4056-9bdb-b3c05ae333cc/as/Dzire_Performance_cruise-control_desktop.png?width=1280",
        "width": 1280,
        "height": 864
      },
      {
        "angle": "rear",
        "localPath": "/cars/dzire/rear.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:dcb80bf0-b7be-4ddc-9ba0-1b248acf6654/as/Dzire_TVC_Desktop_Dummy.png?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "side",
        "localPath": "/cars/dzire/side.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:d25a3965-3e92-433b-b274-079cab94dadb/as/Dzire_desk-Varient_2000x1171.png?width=1280",
        "width": 1280,
        "height": 750
      }
    ]
  },
  "fronx": {
    "slug": "fronx",
    "oemId": "maruti",
    "oemName": "Maruti Suzuki",
    "name": "Fronx",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/fronx.webp",
    "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:cbaaf7a8-eef9-4137-9e91-8e914f6ba4f2/as/fronx_fold_Desktop_Image.png?width=1280",
    "width": 1280,
    "height": 544,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/fronx/front.webp",
        "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:8f2a0648-8e42-48d1-9307-3c891264d0db/as/Fronx_Desktop_Auto-Gear-Shift.jpg?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/fronx/lifestyle.webp",
        "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:86df4de5-1b17-4a60-8f89-0e68f76a677a/as/Fronx_TVC_Desktop_Image.png?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "rear",
        "localPath": "/cars/fronx/rear.webp",
        "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:f5af81b2-f5f7-4d5d-92cf-6fd1a9293937/as/Fronx_Desktop_Advanced_K_Series.jpg?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "side",
        "localPath": "/cars/fronx/side.webp",
        "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:cbaaf7a8-eef9-4137-9e91-8e914f6ba4f2/as/fronx_fold_Desktop_Image.png?width=1280",
        "width": 1280,
        "height": 720
      }
    ]
  },
  "brezza": {
    "slug": "brezza",
    "oemId": "maruti",
    "oemName": "Maruti Suzuki",
    "name": "Brezza",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/brezza.webp",
    "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:137832fc-eac8-40bf-88f3-951aab6cfa1d/as/desk-bre-thumbnail.png?width=1280",
    "width": 1200,
    "height": 676,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/brezza/front.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:150357a7-7e1b-4e98-9078-2b658a839e58/as/desksafeexit.jpg?width=1280",
        "width": 1280,
        "height": 864
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/brezza/lifestyle.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:128f58f0-2bd1-4180-843f-1824688f4a4e/as/desk-b-esp.jpg?width=1280",
        "width": 1280,
        "height": 864
      },
      {
        "angle": "rear",
        "localPath": "/cars/brezza/rear.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:2a73148d-58b9-4a45-b41d-6a399326a178/as/camdesk.png?width=1280",
        "width": 1280,
        "height": 864
      },
      {
        "angle": "side",
        "localPath": "/cars/brezza/side.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:27ff13ee-4d71-48d9-a974-3e7d3f70285b/as/deskairbag.jpg?width=1280",
        "width": 1280,
        "height": 864
      }
    ]
  },
  "ertiga": {
    "slug": "ertiga",
    "oemId": "maruti",
    "oemName": "Maruti Suzuki",
    "name": "Ertiga",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/ertiga.webp",
    "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:25689afa-3e3d-4980-913f-03f695a1a37f/as/Key-Visual_2000x1171.jpg?width=1280",
    "width": 1200,
    "height": 702,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/ertiga/front.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:4bee897f-dff3-4f72-b772-0c06ebbca9c8/as/Dynamic-Chrome-Winged-Front-Grille_2560x1440.jpg?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/ertiga/lifestyle.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:c5beb4ff-d46c-45db-9c59-e28f07044343/as/New-OVRM-desktop-image.jpg?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "rear",
        "localPath": "/cars/ertiga/rear.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:af1b5cdb-542f-464c-bae5-5598865055fc/as/New-Back-Door-Garnish-desktop-image.jpg?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "side",
        "localPath": "/cars/ertiga/side.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:15e21152-7386-4891-80b5-b3a3520ff3af/as/Ertiga-CNG.jpg?width=1280",
        "width": 1280,
        "height": 864
      }
    ]
  },
  "victoris": {
    "slug": "victoris",
    "oemId": "maruti",
    "oemName": "Maruti Suzuki",
    "name": "Victoris",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/victoris.webp",
    "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:66f35445-6dde-4e98-8aef-3aab746cc6d9/as/Banner_desktop.png?width=1280",
    "width": 1200,
    "height": 702,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/victoris/front.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:2bb0c9c5-82cd-48c6-87af-21fedf9c2ce8/as/Desktop-Bold-cut-LED-DRLs-and-Headlamps.jpg?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/victoris/lifestyle.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:35964a12-8287-4443-8e44-4b34fb0f227f/as/Desktop-New-performance-02-fold.png?width=1280",
        "width": 611,
        "height": 640
      },
      {
        "angle": "rear",
        "localPath": "/cars/victoris/rear.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:3669bada-c0d8-49ec-bd7f-b7829a2de19c/as/Desktop-Segmented-Rear-LED-Tail-Lamps.jpg?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "side",
        "localPath": "/cars/victoris/side.webp",
        "sourceUrl": "https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:3b14fedb-66e4-4f4e-9c61-4abdb972c656/as/360-View.png?width=1280",
        "width": 1280,
        "height": 864
      }
    ]
  },
  "grand-vitara": {
    "slug": "grand-vitara",
    "oemId": "maruti",
    "oemName": "Maruti Suzuki",
    "name": "Grand Vitara",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/grand-vitara.webp",
    "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:4060df6c-db0c-47c2-8895-64589424487a/as/Showroom_Teaser_800x584.jpg?width=1280",
    "width": 800,
    "height": 584,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/grand-vitara/front.webp",
        "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:88fa185a-917c-4284-aa87-546b65d38888/as/GV_8_Sec_Desktop_Image.png?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/grand-vitara/lifestyle.webp",
        "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:4295c505-aaa1-4788-a7a0-ab809016497a/as/AR-AM-Rangeman-360-camera-view-Shot-v2-copy.png?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "rear",
        "localPath": "/cars/grand-vitara/rear.webp",
        "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:89dce121-4066-4fb8-8219-d0fb9cac8451/as/GV_Smart_Play_Pro_Desktop.jpg?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "side",
        "localPath": "/cars/grand-vitara/side.webp",
        "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:1f4e6bff-421d-4924-a99f-605f5ff6158e/as/Ar_Pk_Maruti_RangeMan_Hybrid_2022_AIRBAG_SIDE_CUT_V-4.jpg?width=1280",
        "width": 1280,
        "height": 720
      }
    ]
  },
  "xl6": {
    "slug": "xl6",
    "oemId": "maruti",
    "oemName": "Maruti Suzuki",
    "name": "XL6",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/xl6.webp",
    "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:0bac6481-9a9b-468f-94f1-f9266ede246d/as/RegisterInterest_XL-6_desk.jpg?width=1280",
    "width": 1038,
    "height": 1038,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/xl6/front.webp",
        "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:918d528f-4d3f-4612-a6f5-ab893889d689/as/XL6-FrontTilted-335x185.png?width=1280",
        "width": 1005,
        "height": 556
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/xl6/lifestyle.webp",
        "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:f4a1c81c-8c3a-4a7b-94d3-d407e2d86ac5/as/XL6_Banner_Image_Desktop.png?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "rear",
        "localPath": "/cars/xl6/rear.webp",
        "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:069c26d2-dbbd-4a1a-bb5f-ba61dc5d4a20/as/XL6_image_Hill-hold-1_21-07-25.png?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "side",
        "localPath": "/cars/xl6/side.webp",
        "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:2fbc5dd1-4e1d-4e38-ac78-9dd3e0fe3d26/as/8_sec_Image_Desktop.png?width=1280",
        "width": 1280,
        "height": 720
      }
    ]
  },
  "jimny": {
    "slug": "jimny",
    "oemId": "maruti",
    "oemName": "Maruti Suzuki",
    "name": "Jimny",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/jimny.webp",
    "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:5716197a-a15e-424a-ad05-52b52dada745/as/JIMNY_fold_desktop_image.png?width=1280",
    "width": 1200,
    "height": 676,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/jimny/front.webp",
        "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:2a31eb9e-6b3a-4013-b103-b27531fd5a2f/as/front-tilted-335x185.png?width=1280",
        "width": 1005,
        "height": 556
      },
      {
        "angle": "interior",
        "localPath": "/cars/jimny/interior.webp",
        "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:cb107b18-0138-494d-9353-1f1156af1f55/as/JIMNY_Interior_Desktop_Image.png?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/jimny/lifestyle.webp",
        "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:ca4fee72-899f-45bd-b730-a2539f02bfbc/as/Jimny_TVC_Desktop_Image.png?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "side",
        "localPath": "/cars/jimny/side.webp",
        "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:014986fa-abff-4ecc-843d-f8ead83d4bf8/as/Jimny_Rigid-Axle-Suspension-13.png?width=1280",
        "width": 1280,
        "height": 720
      }
    ]
  },
  "e-vitara": {
    "slug": "e-vitara",
    "oemId": "maruti",
    "oemName": "Maruti Suzuki",
    "name": "e Vitara",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/e-vitara.webp",
    "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:53a4acfc-af85-4f88-bdb8-0637d3a3f675/as/E_Vitara-Ice-KV_RYI_Car.jpg?width=1280",
    "width": 804,
    "height": 584,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/e-vitara/front.webp",
        "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:0247d441-e391-44a4-a940-8eeafeb64815/as/Ev_locator.jpeg?width=1280",
        "width": 1280,
        "height": 716
      },
      {
        "angle": "interior",
        "localPath": "/cars/e-vitara/interior.webp",
        "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:3bd0df62-c2c7-49bb-a26f-293a86a14c78/as/AR-AM-E-Vitara-2024-Floating-console-driver-side-SHOT--v3-copy-2.jpg?width=1280",
        "width": 1280,
        "height": 874
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/e-vitara/lifestyle.webp",
        "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:dd526c4c-3602-415a-8524-df7245b89752/as/AR_BP_NEXA_E-VITARA_E_GRID_BATTERY_03-copy-2.jpg.png?width=1280",
        "width": 1280,
        "height": 984
      },
      {
        "angle": "rear",
        "localPath": "/cars/e-vitara/rear.webp",
        "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:5ffd27db-e4de-4935-a007-bcd21b0bd2da/as/AR_AD_NOV_24_NEXA_YY8_E-VITARA_FRONT_REAR_PARKING_SENSORS_01_TIFF_Safety-Tech.jpg?width=1280",
        "width": 1280,
        "height": 720
      }
    ]
  },
  "invicto": {
    "slug": "invicto",
    "oemId": "maruti",
    "oemName": "Maruti Suzuki",
    "name": "Invicto",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/invicto.webp",
    "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:34fe2435-6a60-4bf4-ada1-147c89e026ee/as/RegisterInterest_Invicto_desk.jpg?width=1280",
    "width": 1038,
    "height": 1038,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/invicto/front.webp",
        "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:4be11301-09e7-4df0-8f6d-1e43f729e629/as/InvictoFrontTilted-335x185.png?width=1280",
        "width": 1005,
        "height": 556
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/invicto/lifestyle.webp",
        "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:5f4dbf55-5446-4892-a75f-ab4b5137d4c9/as/Invicto_TVC_Desktop_Image.png?width=1280",
        "width": 854,
        "height": 480
      },
      {
        "angle": "rear",
        "localPath": "/cars/invicto/rear.webp",
        "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:93db3aba-c00e-45a0-b973-12cfe59f25d9/as/Invicto_Banner_Image.png?width=1280",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "side",
        "localPath": "/cars/invicto/side.webp",
        "sourceUrl": "https://www.nexaexperience.com/adobe/assets/urn:aaid:aem:708c0088-c4bd-4629-afa7-f64623b64dad/as/Invicto_360-View-Camera-1.png?width=1280",
        "width": 1280,
        "height": 720
      }
    ]
  },
  "grand-i10-nios": {
    "slug": "grand-i10-nios",
    "oemId": "hyundai",
    "oemName": "Hyundai",
    "name": "Grand i10 Nios",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/grand-i10-nios.webp",
    "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Grand-i10-Nios/Highlights/Grandi10niosnew/innerkvnioscng-tab.jpg",
    "width": 718,
    "height": 384,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/grand-i10-nios/front.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Grand-i10-Nios/Highlights/Grandi10niosnew/thumbnail-pc.jpg",
        "width": 1120,
        "height": 600
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/grand-i10-nios/lifestyle.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Grand-i10-Nios/Highlights/Grandi10niosnew/thumbnail-tab.jpg",
        "width": 718,
        "height": 384
      },
      {
        "angle": "rear",
        "localPath": "/cars/grand-i10-nios/rear.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Grand-i10-Nios/Highlights/Grandi10niosnew/innerkvnioscng-PC.jpg",
        "width": 1280,
        "height": 372
      },
      {
        "angle": "side",
        "localPath": "/cars/grand-i10-nios/side.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Grand-i10-Nios/Highlights/pc/niossaf1.png",
        "width": 1120,
        "height": 600
      }
    ]
  },
  "exter": {
    "slug": "exter",
    "oemId": "hyundai",
    "oemName": "Hyundai",
    "name": "Exter",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/exter.webp",
    "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/vehicle-thumbnail/Thumbnail/exter_thumbnail_pc.png",
    "width": 460,
    "height": 250,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/exter/front.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Exter/Highlights/externewinnerkv-pc.jpg",
        "width": 1280,
        "height": 372
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/exter/lifestyle.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Exter/Highlights/externewinnerkv-tab.jpg",
        "width": 718,
        "height": 384
      },
      {
        "angle": "rear",
        "localPath": "/cars/exter/rear.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Exter/Highlights/block-dcut-exter2.jpg",
        "width": 544,
        "height": 360
      },
      {
        "angle": "side",
        "localPath": "/cars/exter/side.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Exter/Highlights/exter-knight-small.jpg",
        "width": 544,
        "height": 360
      }
    ]
  },
  "aura": {
    "slug": "aura",
    "oemId": "hyundai",
    "oemName": "Hyundai",
    "name": "Aura",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/aura.webp",
    "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/vehicle-thumbnail/Thumbnail/aura_thumbnail_pc.png",
    "width": 460,
    "height": 250,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/aura/front.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Aura/Highlights/pc/aurainner-pc.jpg",
        "width": 1280,
        "height": 372
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/aura/lifestyle.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Aura/Highlights/pc/aurainner-tab.jpg",
        "width": 718,
        "height": 384
      },
      {
        "angle": "rear",
        "localPath": "/cars/aura/rear.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Aura/Highlights/pc/aurahighlight_top_pc.jpg",
        "width": 1280,
        "height": 464
      },
      {
        "angle": "side",
        "localPath": "/cars/aura/side.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Aura/Highlights/pc/aurahighlight_top_tab.jpg",
        "width": 718,
        "height": 384
      }
    ]
  },
  "i20": {
    "slug": "i20",
    "oemId": "hyundai",
    "oemName": "Hyundai",
    "name": "i20",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/i20.webp",
    "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/vehicle-thumbnail/Thumbnail/i20pe_PC.png",
    "width": 460,
    "height": 250,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/i20/front.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/i20/Highlights/video_thumbnail-tab.jpg",
        "width": 718,
        "height": 384
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/i20/lifestyle.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/i20-n-line/Highlights/pc/i20-n-linethumbnail-pc.png",
        "width": 460,
        "height": 250
      },
      {
        "angle": "rear",
        "localPath": "/cars/i20/rear.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/i20/Highlights/knight/i20sidestudiobig.jpg",
        "width": 1120,
        "height": 600
      },
      {
        "angle": "side",
        "localPath": "/cars/i20/side.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/i20/Highlights/video_thumbnail-pc.jpg",
        "width": 1120,
        "height": 600
      }
    ]
  },
  "venue": {
    "slug": "venue",
    "oemId": "hyundai",
    "oemName": "Hyundai",
    "name": "Venue",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/venue.webp",
    "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/vehicle-thumbnail/Thumbnail/venue_thumbnail_pc.png",
    "width": 460,
    "height": 250,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/venue/front.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Venue/360/hazel-blue/pc/hazel-blue_5.png",
        "width": 1120,
        "height": 426
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/venue/lifestyle.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Venue/360/mystic-sapphire/pc/mystic-sapphire_5.png",
        "width": 1120,
        "height": 426
      },
      {
        "angle": "rear",
        "localPath": "/cars/venue/rear.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Venue/360/hazel-blue-matte/pc/hazel-blue-matte_5.png",
        "width": 1120,
        "height": 426
      },
      {
        "angle": "side",
        "localPath": "/cars/venue/side.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Venue/360/mystic-sapphire-matte/pc/mystic-sapphire-matte_5.png",
        "width": 1120,
        "height": 426
      }
    ]
  },
  "i20-n-line": {
    "slug": "i20-n-line",
    "oemId": "hyundai",
    "oemName": "Hyundai",
    "name": "i20 N Line",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/i20-n-line.webp",
    "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/i20-n-line/Highlights/pc/i20-n-linethumbnail-pc.png",
    "width": 460,
    "height": 250,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/i20-n-line/front.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/i20-n-line/Highlights/pc/i20nlineinnerkv-pc.jpg",
        "width": 1280,
        "height": 372
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/i20-n-line/lifestyle.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/i20-n-line/Highlights/pc/i20nlineinnerkv-tab.jpg",
        "width": 718,
        "height": 384
      },
      {
        "angle": "rear",
        "localPath": "/cars/i20-n-line/rear.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/i20-n-line/Highlights/knight/i20nlineradiogrille.jpg",
        "width": 544,
        "height": 360
      },
      {
        "angle": "side",
        "localPath": "/cars/i20-n-line/side.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/i20-n-line/Highlights/knight/i20nlineexteriorkv2.jpg",
        "width": 1120,
        "height": 600
      }
    ]
  },
  "bayon": {
    "slug": "bayon",
    "oemId": "hyundai",
    "oemName": "Hyundai",
    "name": "Bayon",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/bayon.webp",
    "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/vehicle-thumbnail/Thumbnail/bayon-thumb-pc.png",
    "width": 460,
    "height": 250,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/bayon/front.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/bayon/highlights/bayon-ext-pc1.png",
        "width": 544,
        "height": 360
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/bayon/lifestyle.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/bayon/highlights/bayon-thumb-pc.png",
        "width": 460,
        "height": 250
      },
      {
        "angle": "rear",
        "localPath": "/cars/bayon/rear.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/bayon/360/fiery-red-dual-tone/pc/fiery-red-dual-tone_5.png",
        "width": 1120,
        "height": 426
      },
      {
        "angle": "side",
        "localPath": "/cars/bayon/side.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/bayon/360/fiery-red/pc/fiery-red_5.png",
        "width": 1120,
        "height": 426
      }
    ]
  },
  "creta": {
    "slug": "creta",
    "oemId": "hyundai",
    "oemName": "Hyundai",
    "name": "Creta",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/creta.webp",
    "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/vehicle-thumbnail/Thumbnail/creta-thumbnail-pc.png",
    "width": 460,
    "height": 250,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/creta/front.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Creta/creta_10_years_thumb_des_banner.jpg",
        "width": 1120,
        "height": 600
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/creta/lifestyle.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Creta/creta_10_years_thumb_tab_banner.jpg",
        "width": 718,
        "height": 384
      },
      {
        "angle": "rear",
        "localPath": "/cars/creta/rear.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Creta/Highlights/home/cretakingknightinnerkv-tab.jpg",
        "width": 718,
        "height": 384
      },
      {
        "angle": "side",
        "localPath": "/cars/creta/side.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Creta/Highlights/home/cretakingknightinnerkv-pc.jpg",
        "width": 1280,
        "height": 372
      }
    ]
  },
  "verna": {
    "slug": "verna",
    "oemId": "hyundai",
    "oemName": "Hyundai",
    "name": "Verna",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/verna.webp",
    "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/vehicle-thumbnail/Thumbnail/verna_thumbanil_pc.png",
    "width": 460,
    "height": 250,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/verna/front.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Verna/Highlights/atlas-white_5.png",
        "width": 1120,
        "height": 426
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/verna/lifestyle.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Verna/Highlights/abyss-black_5.png",
        "width": 1120,
        "height": 426
      },
      {
        "angle": "rear",
        "localPath": "/cars/verna/rear.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Verna/Highlights/starry-night_5.png",
        "width": 1120,
        "height": 426
      },
      {
        "angle": "side",
        "localPath": "/cars/verna/side.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Verna/Highlights/titan-grey_5.png",
        "width": 1120,
        "height": 426
      }
    ]
  },
  "alcazar": {
    "slug": "alcazar",
    "oemId": "hyundai",
    "oemName": "Hyundai",
    "name": "Alcazar",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/alcazar.webp",
    "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Alcazar/Gallery/alcazargallerybig1.jpg",
    "width": 1120,
    "height": 600,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/alcazar/front.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Alcazar/Highlights/pc/alcazarboldkvpc2.jpg",
        "width": 1280,
        "height": 372
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/alcazar/lifestyle.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Alcazar/Highlights/pc/alcazarboldkvtab2.jpg",
        "width": 718,
        "height": 384
      },
      {
        "angle": "rear",
        "localPath": "/cars/alcazar/rear.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Alcazar/Highlights/pc/alcazarmetalpedals.jpg",
        "width": 512,
        "height": 340
      },
      {
        "angle": "side",
        "localPath": "/cars/alcazar/side.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/Alcazar/Highlights/pc/alcazar-skidplatebumper.jpg",
        "width": 544,
        "height": 360
      }
    ]
  },
  "creta-electric": {
    "slug": "creta-electric",
    "oemId": "hyundai",
    "oemName": "Hyundai",
    "name": "Creta Electric",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/creta-electric.webp",
    "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/creta-electric/highlights/creta-electric-gal2.jpg",
    "width": 1120,
    "height": 600,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/creta-electric/front.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/creta-electric/highlights/pc/cretaelectricnewbanner-pc.jpg",
        "width": 1280,
        "height": 372
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/creta-electric/lifestyle.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/creta-electric/highlights/cretaevthumbnail_tab.png",
        "width": 718,
        "height": 384
      },
      {
        "angle": "rear",
        "localPath": "/cars/creta-electric/rear.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/creta-electric/highlights/pc/cretaev-allblack.jpg",
        "width": 544,
        "height": 360
      },
      {
        "angle": "side",
        "localPath": "/cars/creta-electric/side.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/creta-electric/performance/performance-cr-banner.jpg",
        "width": 1120,
        "height": 600
      }
    ]
  },
  "ioniq-5": {
    "slug": "ioniq-5",
    "oemId": "hyundai",
    "oemName": "Hyundai",
    "name": "Ioniq 5",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/ioniq-5.webp",
    "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/vehicle-thumbnail/Thumbnail/ioniq_thumbnail_pc.png",
    "width": 460,
    "height": 250,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/ioniq-5/front.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/ioniq-5/360/midnight-black-pearl/pc/midnight-black-pearl_5.png",
        "width": 1120,
        "height": 426
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/ioniq-5/lifestyle.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/ioniq-5/360/titan-grey/pc/titan-grey_5.png",
        "width": 1120,
        "height": 426
      },
      {
        "angle": "rear",
        "localPath": "/cars/ioniq-5/rear.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/ioniq-5/highlights/power-your-world-with-hyundai-banner.png",
        "width": 1280,
        "height": 464
      },
      {
        "angle": "side",
        "localPath": "/cars/ioniq-5/side.webp",
        "sourceUrl": "https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/ioniq-5/360/optic-white/pc/optic-white_5.png",
        "width": 1120,
        "height": 426
      }
    ]
  },
  "tiago": {
    "slug": "tiago",
    "oemId": "tata",
    "oemName": "Tata Motors",
    "name": "Tiago",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/tiago.webp",
    "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/ArizonaBlue-0?wid=1200&fmt=webp-alpha",
    "width": 759,
    "height": 515,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/tiago/front.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/ArizonaBlue-27?wid=1200&fmt=webp-alpha",
        "width": 908,
        "height": 512
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/tiago/lifestyle.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/ArizonaBlue-5?wid=1200&fmt=webp-alpha",
        "width": 973,
        "height": 507
      },
      {
        "angle": "rear",
        "localPath": "/cars/tiago/rear.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/ArizonaBlue-18?wid=1200&fmt=webp-alpha",
        "width": 751,
        "height": 553
      },
      {
        "angle": "side",
        "localPath": "/cars/tiago/side.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/ArizonaBlue-9?wid=1200&fmt=webp-alpha",
        "width": 902,
        "height": 531
      }
    ]
  },
  "aeris": {
    "slug": "aeris",
    "oemId": "tata",
    "oemName": "Tata Motors",
    "name": "Aeris",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "https://cars.tatamotors.com/ (WAF HTTP 403; Scene7 lacks unbadged studio render)",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Tata Motors ICE portal returned HTTP 403 and public CDN carries only text-overlaid launch photography; renders structured specification plate fallback."
  },
  "punch": {
    "slug": "punch",
    "oemId": "tata",
    "oemName": "Tata Motors",
    "name": "Punch",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/punch.webp",
    "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/Caramel-0?wid=1200&fmt=webp-alpha",
    "width": 729,
    "height": 440,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/punch/front.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/Caramel-27?wid=1200&fmt=webp-alpha",
        "width": 877,
        "height": 438
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/punch/lifestyle.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/Caramel-5?wid=1200&fmt=webp-alpha",
        "width": 896,
        "height": 435
      },
      {
        "angle": "rear",
        "localPath": "/cars/punch/rear.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/Caramel-18?wid=1200&fmt=webp-alpha",
        "width": 728,
        "height": 475
      },
      {
        "angle": "side",
        "localPath": "/cars/punch/side.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/Caramel-9?wid=1200&fmt=webp-alpha",
        "width": 866,
        "height": 459
      }
    ]
  },
  "altroz": {
    "slug": "altroz",
    "oemId": "tata",
    "oemName": "Tata Motors",
    "name": "Altroz",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/altroz.webp",
    "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/OperaBlue-0?wid=1200&fmt=webp-alpha",
    "width": 896,
    "height": 603,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/altroz/front.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/OperaBlue-27?wid=1200&fmt=webp-alpha",
        "width": 1058,
        "height": 606
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/altroz/lifestyle.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/OperaBlue-5?wid=1200&fmt=webp-alpha",
        "width": 1020,
        "height": 602
      },
      {
        "angle": "rear",
        "localPath": "/cars/altroz/rear.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/OperaBlue-18?wid=1200&fmt=webp-alpha",
        "width": 1058,
        "height": 657
      },
      {
        "angle": "side",
        "localPath": "/cars/altroz/side.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/OperaBlue-9?wid=1200&fmt=webp-alpha",
        "width": 1058,
        "height": 631
      }
    ]
  },
  "tiago-ev": {
    "slug": "tiago-ev",
    "oemId": "tata",
    "oemName": "Tata Motors",
    "name": "Tiago EV",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/tiago-ev.webp",
    "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/tiago/year-2025/ev/xz-plus-lux-tech-lr/chill-lime/main-images/chilllime-side.png",
    "width": 1200,
    "height": 458,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/tiago-ev/front.webp",
        "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/tiago/year-2026/ev/promoting-vc/dehradun-dew/main-images/DehradunDew-0.png",
        "width": 918,
        "height": 648
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/tiago-ev/lifestyle.webp",
        "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/tiago/year-2026/ev/promoting-vc/daytona-grey/main-images/MatheranMonsoon-0.png",
        "width": 918,
        "height": 648
      },
      {
        "angle": "rear",
        "localPath": "/cars/tiago-ev/rear.webp",
        "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/tiago/year-2026/ev/promoting-vc/pristine-white/main-images/PrestineWhite-0.png",
        "width": 918,
        "height": 648
      },
      {
        "angle": "side",
        "localPath": "/cars/tiago-ev/side.webp",
        "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/tiago/year-2026/ev/promoting-vc/pangong-pulse/main-images/PangongPulse-0.png",
        "width": 918,
        "height": 648
      }
    ]
  },
  "nexon": {
    "slug": "nexon",
    "oemId": "tata",
    "oemName": "Tata Motors",
    "name": "Nexon",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/nexon.webp",
    "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/FearlessPurple-0?wid=1200&fmt=webp-alpha",
    "width": 1042,
    "height": 436,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/nexon/front.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/FearlessPurple-27?wid=1200&fmt=webp-alpha",
        "width": 1058,
        "height": 603
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/nexon/lifestyle.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/FearlessPurple-5?wid=1200&fmt=webp-alpha",
        "width": 1058,
        "height": 599
      },
      {
        "angle": "rear",
        "localPath": "/cars/nexon/rear.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/FearlessPurple-18?wid=1200&fmt=webp-alpha",
        "width": 1058,
        "height": 644
      },
      {
        "angle": "side",
        "localPath": "/cars/nexon/side.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/FearlessPurple-9?wid=1200&fmt=webp-alpha",
        "width": 1058,
        "height": 626
      }
    ]
  },
  "punch-ev": {
    "slug": "punch-ev",
    "oemId": "tata",
    "oemName": "Tata Motors",
    "name": "Punch EV",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/punch-ev.webp",
    "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/punch/year-2026/ev/promoting-vc/360-exterior/bengal-rouge/BengalRouge-0.png",
    "width": 918,
    "height": 648,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/punch-ev/front.webp",
        "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/punch/year-2026/ev/promoting-vc/360-exterior/fearless-yellow/FearlessYellow-0.png",
        "width": 918,
        "height": 648
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/punch-ev/lifestyle.webp",
        "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/punch/year-2026/ev/promoting-vc/360-exterior/caramel/Caramel-0.png",
        "width": 918,
        "height": 648
      },
      {
        "angle": "rear",
        "localPath": "/cars/punch-ev/rear.webp",
        "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/punch/year-2026/ev/promoting-vc/360-exterior/pristine-white/PrestineWhite-0.png",
        "width": 918,
        "height": 648
      },
      {
        "angle": "side",
        "localPath": "/cars/punch-ev/side.webp",
        "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/punch/year-2026/ev/promoting-vc/360-exterior/oxide/EmpoweredOxide-0.png",
        "width": 918,
        "height": 648
      }
    ]
  },
  "curvv": {
    "slug": "curvv",
    "oemId": "tata",
    "oemName": "Tata Motors",
    "name": "Curvv",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/curvv.webp",
    "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/GoldEssence-0?wid=1200&fmt=webp-alpha",
    "width": 1058,
    "height": 744,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/curvv/front.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/GoldEssence-27?wid=1200&fmt=webp-alpha",
        "width": 1058,
        "height": 744
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/curvv/lifestyle.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/GoldEssence-5?wid=1200&fmt=webp-alpha",
        "width": 1058,
        "height": 744
      },
      {
        "angle": "rear",
        "localPath": "/cars/curvv/rear.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/GoldEssence-18?wid=1200&fmt=webp-alpha",
        "width": 1058,
        "height": 744
      },
      {
        "angle": "side",
        "localPath": "/cars/curvv/side.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/GoldEssence-9?wid=1200&fmt=webp-alpha",
        "width": 1058,
        "height": 744
      }
    ]
  },
  "sierra": {
    "slug": "sierra",
    "oemId": "tata",
    "oemName": "Tata Motors",
    "name": "Sierra",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/sierra.webp",
    "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/BengalRouge-0?wid=1200&fmt=webp-alpha",
    "width": 738,
    "height": 431,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/sierra/front.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/BengalRouge-27?wid=1200&fmt=webp-alpha",
        "width": 888,
        "height": 437
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/sierra/lifestyle.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/BengalRouge-5?wid=1200&fmt=webp-alpha",
        "width": 918,
        "height": 432
      },
      {
        "angle": "rear",
        "localPath": "/cars/sierra/rear.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/BengalRouge-18?wid=1200&fmt=webp-alpha",
        "width": 729,
        "height": 460
      },
      {
        "angle": "side",
        "localPath": "/cars/sierra/side.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/BengalRouge-9?wid=1200&fmt=webp-alpha",
        "width": 884,
        "height": 447
      }
    ]
  },
  "nexon-ev": {
    "slug": "nexon-ev",
    "oemId": "tata",
    "oemName": "Tata Motors",
    "name": "Nexon EV",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/nexon-ev.webp",
    "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/nexon/year-2023/ev/empowered-plus-45/oxide/main-images/oxide-side.png",
    "width": 1200,
    "height": 458,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/nexon-ev/front.webp",
        "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/nexon/year-2026/ev/promoting-vc/360-exterior/creative-ocean/CreativeOcean-0.png",
        "width": 918,
        "height": 648
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/nexon-ev/lifestyle.webp",
        "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/nexon/year-2026/ev/promoting-vc/360-exterior/coorg-cloud/new/new/CoorgCloud-0.png",
        "width": 918,
        "height": 648
      },
      {
        "angle": "rear",
        "localPath": "/cars/nexon-ev/rear.webp",
        "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/nexon/year-2026/ev/promoting-vc/360-exterior/pristine-white/PristineWhite-0.png",
        "width": 918,
        "height": 648
      },
      {
        "angle": "side",
        "localPath": "/cars/nexon-ev/side.webp",
        "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/nexon/year-2026/ev/promoting-vc/360-exterior/daytona-grey/DaytonaGrey-0.png",
        "width": 918,
        "height": 648
      }
    ]
  },
  "harrier": {
    "slug": "harrier",
    "oemId": "tata",
    "oemName": "Tata Motors",
    "name": "Harrier",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/harrier.webp",
    "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/CoralRed-0?wid=1200&fmt=webp-alpha",
    "width": 1058,
    "height": 744,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/harrier/front.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/CoralRed-27?wid=1200&fmt=webp-alpha",
        "width": 1058,
        "height": 744
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/harrier/lifestyle.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/CoralRed-5?wid=1200&fmt=webp-alpha",
        "width": 1058,
        "height": 744
      },
      {
        "angle": "rear",
        "localPath": "/cars/harrier/rear.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/CoralRed-18?wid=1200&fmt=webp-alpha",
        "width": 1058,
        "height": 744
      },
      {
        "angle": "side",
        "localPath": "/cars/harrier/side.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/CoralRed-9?wid=1200&fmt=webp-alpha",
        "width": 1058,
        "height": 744
      }
    ]
  },
  "safari": {
    "slug": "safari",
    "oemId": "tata",
    "oemName": "Tata Motors",
    "name": "Safari",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/safari.webp",
    "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/CosmicGold-0?wid=1200&fmt=webp-alpha",
    "width": 1058,
    "height": 744,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/safari/front.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/CosmicGold-27?wid=1200&fmt=webp-alpha",
        "width": 1058,
        "height": 744
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/safari/lifestyle.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/CosmicGold-5?wid=1200&fmt=webp-alpha",
        "width": 1058,
        "height": 744
      },
      {
        "angle": "rear",
        "localPath": "/cars/safari/rear.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/CosmicGold-18?wid=1200&fmt=webp-alpha",
        "width": 1058,
        "height": 744
      },
      {
        "angle": "side",
        "localPath": "/cars/safari/side.webp",
        "sourceUrl": "https://s7ap1.scene7.com/is/image/tatamotors/CosmicGold-9?wid=1200&fmt=webp-alpha",
        "width": 1058,
        "height": 744
      }
    ]
  },
  "curvv-ev": {
    "slug": "curvv-ev",
    "oemId": "tata",
    "oemName": "Tata Motors",
    "name": "Curvv EV",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/curvv-ev.webp",
    "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/curvv/year-2025/ev/promoting-vc/360/empowered-oxide/empoweredoxide-0.png",
    "width": 918,
    "height": 648,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/curvv-ev/front.webp",
        "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/curvv/year-2025/ev/promoting-vc/360/virtual-sunrise/virtualsunrise-0.png",
        "width": 918,
        "height": 648
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/curvv-ev/lifestyle.webp",
        "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/curvv/year-2025/ev/promoting-vc/360/prestine-white/prestinewhite-0.png",
        "width": 918,
        "height": 648
      },
      {
        "angle": "rear",
        "localPath": "/cars/curvv-ev/rear.webp",
        "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/curvv/year-2026/ev/promoting-vc/360/nitro-crimson/NitroCrimson-0.png",
        "width": 918,
        "height": 648
      },
      {
        "angle": "side",
        "localPath": "/cars/curvv-ev/side.webp",
        "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/curvv/year-2025/ev/promoting-vc/360/virtual-sunrise/virtualsunrise-24.png",
        "width": 918,
        "height": 648
      }
    ]
  },
  "sierra-ev": {
    "slug": "sierra-ev",
    "oemId": "tata",
    "oemName": "Tata Motors",
    "name": "Sierra EV",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/sierra-ev.webp",
    "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/sierra/year-2026/ev/promoting-vc/360/andaman-adventure/AndamanAdventure-0.png",
    "width": 918,
    "height": 648,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/sierra-ev/front.webp",
        "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/sierra/year-2026/ev/promoting-vc/360/coorg-cloud/CoorgCloud-0.png",
        "width": 918,
        "height": 648
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/sierra-ev/lifestyle.webp",
        "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/sierra/year-2026/ev/promoting-vc/360/bengal-rouge/BengalRouge-0.png",
        "width": 918,
        "height": 648
      },
      {
        "angle": "rear",
        "localPath": "/cars/sierra-ev/rear.webp",
        "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/sierra/year-2026/ev/promoting-vc/360/prestine-white/PrestineWhite-0.png",
        "width": 918,
        "height": 648
      },
      {
        "angle": "side",
        "localPath": "/cars/sierra-ev/side.webp",
        "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/sierra/year-2026/ev/promoting-vc/360/nainital-noctum/NainitalNoctum-0.png",
        "width": 918,
        "height": 648
      }
    ]
  },
  "harrier-ev": {
    "slug": "harrier-ev",
    "oemId": "tata",
    "oemName": "Tata Motors",
    "name": "Harrier EV",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/harrier-ev.webp",
    "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/harrier/year-2025/ev/promoting-vc/360-exterior/empowered-oxide/empoweredoxide-0.png",
    "width": 918,
    "height": 648,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/harrier-ev/front.webp",
        "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/harrier/year-2025/ev/promoting-vc/360-exterior/prestine-white/prestinewhite-0.png",
        "width": 918,
        "height": 648
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/harrier-ev/lifestyle.webp",
        "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/harrier/year-2025/ev/promoting-vc/360-exterior/nainital-nocturn/nainitalnocturn-0.png",
        "width": 918,
        "height": 648
      },
      {
        "angle": "rear",
        "localPath": "/cars/harrier-ev/rear.webp",
        "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/harrier/year-2025/ev/promoting-vc/360-exterior/seaweed-green/SeaweedGreen-0.png",
        "width": 918,
        "height": 648
      },
      {
        "angle": "side",
        "localPath": "/cars/harrier-ev/side.webp",
        "sourceUrl": "https://ev.tatamotors.com/content/dam/tml/ev/products/harrier/year-2025/ev/promoting-vc/360-exterior/pure-grey/puregrey-0.png",
        "width": 918,
        "height": 648
      }
    ]
  },
  "xuv-3xo": {
    "slug": "xuv-3xo",
    "oemId": "mahindra",
    "oemName": "Mahindra",
    "name": "XUV 3XO",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/xuv-3xo.webp",
    "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-mahindra-product-catalog/default/dwaebe6977/images/X3XO/xlarge/S220_624x296.png",
    "width": 624,
    "height": 296,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/xuv-3xo/front.webp",
        "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-amc-Library/default/dw392a6de1/X3XO/keyhighlights/010-Adrenox-desktop.png",
        "width": 1280,
        "height": 640
      },
      {
        "angle": "interior",
        "localPath": "/cars/xuv-3xo/interior.webp",
        "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-amc-Library/default/dw2ba9289d/X3XO/keyhighlights/005-Panoramic-Sunroof-desktop.png",
        "width": 1280,
        "height": 640
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/xuv-3xo/lifestyle.webp",
        "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-mahindra-product-catalog/default/dwc4930484/images/X3XO/large/S220_602x339.png",
        "width": 602,
        "height": 340
      },
      {
        "angle": "side",
        "localPath": "/cars/xuv-3xo/side.webp",
        "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-amc-Library/default/dwaadcaa62/X3XO/keyhighlights/008-Dolby-desktop.png",
        "width": 1280,
        "height": 640
      }
    ]
  },
  "bolero": {
    "slug": "bolero",
    "oemId": "mahindra",
    "oemName": "Mahindra",
    "name": "Bolero",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/bolero.webp",
    "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-mahindra-product-catalog/default/dw2de0a99b/images/BOL/large/BoleroClassic_602x339.png",
    "width": 602,
    "height": 340,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/bolero/front.webp",
        "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-amc-Library/default/dw70ad3f7a/Bolero/WEBSITBANNER_CC_Desktop1920X829Classic.webp",
        "width": 1280,
        "height": 552
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/bolero/lifestyle.webp",
        "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-mahindra-product-catalog/default/dw4147401f/images/BOL/xlarge/BoleroClassic_624x296.png",
        "width": 624,
        "height": 296
      },
      {
        "angle": "side",
        "localPath": "/cars/bolero/side.webp",
        "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-amc-Library/default/dw462ff42d/Bolero/Desktop-1920-X-829-1-26.jpg",
        "width": 1280,
        "height": 552
      }
    ]
  },
  "thar": {
    "slug": "thar",
    "oemId": "mahindra",
    "oemName": "Mahindra",
    "name": "Thar OG",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/thar.webp",
    "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-amc-Library/default/dwf19cf84b/blog/mahindra-thar-blog11-thumb.jpg",
    "width": 1280,
    "height": 720,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/thar/front.webp",
        "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-amc-Library/default/dwea58aa43/THRN-W511/Desktopog02.webp",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/thar/lifestyle.webp",
        "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-amc-Library/default/dw72c63ee2/THRN-W511/Desktopog01.webp",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "rear",
        "localPath": "/cars/thar/rear.webp",
        "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-amc-Library/default/dw343fa75b/THRN-W511/Key-highlights/Website-images02-31.jpg",
        "width": 1280,
        "height": 640
      },
      {
        "angle": "side",
        "localPath": "/cars/thar/side.webp",
        "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-amc-Library/default/dw30041773/THRN-W511/Key-highlights/Website-images02-33.jpg",
        "width": 1280,
        "height": 640
      }
    ]
  },
  "bolero-neo-plus": {
    "slug": "bolero-neo-plus",
    "oemId": "mahindra",
    "oemName": "Mahindra",
    "name": "Bolero Neo Plus",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/bolero-neo-plus.webp",
    "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-mahindra-product-catalog/default/dw4ddb6399/images/NEOP/xlarge/BoleroNeoPlus_624x296.png",
    "width": 624,
    "height": 296,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/bolero-neo-plus/front.webp",
        "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-mahindra-product-catalog/default/dw4ddb6399/images/NEOP/xlarge/BoleroNeoPlus_624x296.png",
        "width": 624,
        "height": 296
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/bolero-neo-plus/lifestyle.webp",
        "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-mahindra-product-catalog/default/dw24e99287/images/NEO/large/BoleroNeo_602x339.png",
        "width": 602,
        "height": 340
      },
      {
        "angle": "rear",
        "localPath": "/cars/bolero-neo-plus/rear.webp",
        "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-amc-Library/default/dw9fc03bf4/NEOP/Ambulance_milestone_desktop.png",
        "width": 1238,
        "height": 408
      },
      {
        "angle": "side",
        "localPath": "/cars/bolero-neo-plus/side.webp",
        "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-mahindra-product-catalog/default/dwc6625064/images/NEOP/large/BoleroNeoPlus_602x339.png",
        "width": 602,
        "height": 340
      }
    ]
  },
  "thar-roxx": {
    "slug": "thar-roxx",
    "oemId": "mahindra",
    "oemName": "Mahindra",
    "name": "Thar Roxx",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/thar-roxx.webp",
    "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-mahindra-product-catalog/default/dw95b25431/images/TH5D/xlarge/Thar_Roxx_624x296_HP.png",
    "width": 624,
    "height": 296,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/thar-roxx/front.webp",
        "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-amc-Library/default/dwbcdac212/thar-roxx/Desktop-roxx-1.webp",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/thar-roxx/lifestyle.webp",
        "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-mahindra-product-catalog/default/dwa4de1cb1/images/TH5D/large/Thar_Roxx_602x339.png",
        "width": 602,
        "height": 340
      },
      {
        "angle": "side",
        "localPath": "/cars/thar-roxx/side.webp",
        "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-amc-Library/default/dwe78ff443/thar-roxx/Desktop_3.webp",
        "width": 1280,
        "height": 720
      }
    ]
  },
  "scorpio-n": {
    "slug": "scorpio-n",
    "oemId": "mahindra",
    "oemName": "Mahindra",
    "name": "Scorpio-N",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/scorpio-n.webp",
    "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-mahindra-product-catalog/default/dw179166ac/images/SCN/xlarge/Z8L_Oceanic_624x296.png",
    "width": 624,
    "height": 296,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/scorpio-n/front.webp",
        "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-mahindra-product-catalog/default/dw95797f68/images/SCRC/large/ScorpioClassic_602x339.png",
        "width": 602,
        "height": 340
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/scorpio-n/lifestyle.webp",
        "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-mahindra-product-catalog/default/dw3408d691/images/SCN/large/Z8L/Z8L_Oceanic_602x339.png",
        "width": 602,
        "height": 340
      },
      {
        "angle": "rear",
        "localPath": "/cars/scorpio-n/rear.webp",
        "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-amc-Library/default/dw94a7ac92/SCN/Adas-Banner_desktop_V2.png",
        "width": 1280,
        "height": 620
      },
      {
        "angle": "side",
        "localPath": "/cars/scorpio-n/side.webp",
        "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-mahindra-product-catalog/default/dwcb50e8dc/images/SCRC/xlarge/ScorpioClassic_624x296.png",
        "width": 624,
        "height": 296
      }
    ]
  },
  "xuv-3xo-ev": {
    "slug": "xuv-3xo-ev",
    "oemId": "mahindra",
    "oemName": "Mahindra",
    "name": "XUV 3XO EV",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/xuv-3xo-ev.webp",
    "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-amc-Library/default/dw4cec640a/XUV3XO_ev/Desktop/X3XE_Twin_HD_Screens.png",
    "width": 1280,
    "height": 552,
    "angles": [
      {
        "angle": "lifestyle",
        "localPath": "/cars/xuv-3xo-ev/lifestyle.webp",
        "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-amc-Library/default/dw81c70a61/XUV3XO_ev/x3xe-banner-1920x829.jpg",
        "width": 1280,
        "height": 552
      }
    ]
  },
  "xuv-7xo": {
    "slug": "xuv-7xo",
    "oemId": "mahindra",
    "oemName": "Mahindra",
    "name": "XUV 7XO",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/xuv-7xo.webp",
    "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-mahindra-product-catalog/default/dw3a9ff783/images/X7XO/large/AX7L_602x339_RubyVelvet.png",
    "width": 602,
    "height": 340,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/xuv-7xo/front.webp",
        "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-amc-Library/default/dw1175df48/XUV-7XO/banners/AUTO_XUV_7XO_12552451_MK_WEBSITE_BANNER_R2_DESKTOP_1920WX829H_PX_D.webp",
        "width": 1280,
        "height": 556
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/xuv-7xo/lifestyle.webp",
        "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-mahindra-product-catalog/default/dwe61fbdd2/images/X7XO/xlarge/AX7L_624x296_RubyVelvet.png",
        "width": 624,
        "height": 296
      },
      {
        "angle": "rear",
        "localPath": "/cars/xuv-7xo/rear.webp",
        "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-amc-Library/default/dw2fbbdc26/XUV-7XO/banners/AUTO_XUV_7XO_12552451_MK_WEBSITE_BANNER_R2_DESKTOP_1920WX829H_PX_A.webp",
        "width": 1280,
        "height": 556
      },
      {
        "angle": "side",
        "localPath": "/cars/xuv-7xo/side.webp",
        "sourceUrl": "https://auto.mahindra.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Sites-amc-Library/default/dw1f8cc65d/XUV-7XO/banners/70K-Milestone-Website-Desktop.webp",
        "width": 1280,
        "height": 640
      }
    ]
  },
  "be-6": {
    "slug": "be-6",
    "oemId": "mahindra",
    "oemName": "Mahindra",
    "name": "BE 6",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/be-6.webp",
    "sourceUrl": "https://www.mahindraelectricsuv.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Library-Sites-eSUVSharedLibrary/default/dw2de6142c/Be-6e/car_desktop_1.59_transparent.png",
    "width": 1200,
    "height": 752,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/be-6/front.webp",
        "sourceUrl": "https://www.mahindraelectricsuv.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Library-Sites-eSUVSharedLibrary/default/dw79e30529/BE6_SPORTEQ/BANNERS/banner_Freedom_Still_MS_0055-04.jpg",
        "width": 1280,
        "height": 640
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/be-6/lifestyle.webp",
        "sourceUrl": "https://www.mahindraelectricsuv.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Library-Sites-eSUVSharedLibrary/default/dwd884a079/Ride-On/BE6-Ride-On-desktop.png",
        "width": 1280,
        "height": 806
      },
      {
        "angle": "rear",
        "localPath": "/cars/be-6/rear.webp",
        "sourceUrl": "https://www.mahindraelectricsuv.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Library-Sites-eSUVSharedLibrary/default/dwe9aa915a/BE6_SPORTEQ/banner_Freedom_Still_MS_0055-05.jpg",
        "width": 1080,
        "height": 1800
      },
      {
        "angle": "side",
        "localPath": "/cars/be-6/side.webp",
        "sourceUrl": "https://www.mahindraelectricsuv.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Library-Sites-eSUVSharedLibrary/default/dwaef521a9/Be-6e/highlights/117_596X460.jpg",
        "width": 596,
        "height": 460
      }
    ]
  },
  "xev-9s": {
    "slug": "xev-9s",
    "oemId": "mahindra",
    "oemName": "Mahindra",
    "name": "XEV 9S",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/xev-9s.webp",
    "sourceUrl": "https://www.mahindraelectricsuv.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Library-Sites-eSUVSharedLibrary/default/dw11c4e842/XEV-9s/xev9s_desktop_1.59_transparent.png",
    "width": 1200,
    "height": 754,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/xev-9s/front.webp",
        "sourceUrl": "https://www.mahindraelectricsuv.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Library-Sites-eSUVSharedLibrary/default/dw6d6724d2/XEV-9s/XUV-7XO-9S-Bookings.jpg",
        "width": 800,
        "height": 800
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/xev-9s/lifestyle.webp",
        "sourceUrl": "https://www.mahindraelectricsuv.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Library-Sites-eSUVSharedLibrary/default/dw9b4034ad/XEV-9s/banners/XEV9S_WEB_BANNER_PRICE_1920x829.jpg",
        "width": 1280,
        "height": 552
      }
    ]
  },
  "xev-9e": {
    "slug": "xev-9e",
    "oemId": "mahindra",
    "oemName": "Mahindra",
    "name": "XEV 9e",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/xev-9e.webp",
    "sourceUrl": "https://www.mahindraelectricsuv.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Library-Sites-eSUVSharedLibrary/default/dwae08aaa2/XEV-9E-STILUXE/xev-9e-stiluxe-ds.png",
    "width": 588,
    "height": 370,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/xev-9e/front.webp",
        "sourceUrl": "https://www.mahindraelectricsuv.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Library-Sites-eSUVSharedLibrary/default/dw767480f8/homepage/Desktop/xev-Main-Image.jpg",
        "width": 1280,
        "height": 640
      },
      {
        "angle": "interior",
        "localPath": "/cars/xev-9e/interior.webp",
        "sourceUrl": "https://www.mahindraelectricsuv.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Library-Sites-eSUVSharedLibrary/default/dw736aedce/XEV-9s/banners/SAFEST-7-SEATER-WEBSITE-BANNER-1920x960.jpg",
        "width": 1280,
        "height": 640
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/xev-9e/lifestyle.webp",
        "sourceUrl": "https://www.mahindraelectricsuv.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Library-Sites-eSUVSharedLibrary/default/dw4383496f/XEVD/Secure-360-Pro-Wide.jpg",
        "width": 1280,
        "height": 552
      },
      {
        "angle": "side",
        "localPath": "/cars/xev-9e/side.webp",
        "sourceUrl": "https://www.mahindraelectricsuv.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Library-Sites-eSUVSharedLibrary/default/dwae08aaa2/XEV-9E-STILUXE/xev-9e-stiluxe-ds.png",
        "width": 588,
        "height": 370
      }
    ]
  },
  "glanza": {
    "slug": "glanza",
    "oemId": "toyota",
    "oemName": "Toyota",
    "name": "Glanza",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/glanza.webp",
    "sourceUrl": "https://static3.toyotabharat.com/images/showroom/glanza-v3/colors/opulent_red_2000x1138px.webp",
    "width": 1279,
    "height": 728,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/glanza/front.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/glanza-v3/exterior/exterior-feature-1-925X740.webp",
        "width": 925,
        "height": 740
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/glanza/lifestyle.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/glanza-v3/colors/opulent_red_2000x1138px.webp",
        "width": 1279,
        "height": 728
      },
      {
        "angle": "rear",
        "localPath": "/cars/glanza/rear.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/glanza-v3/exterior/exterior-feature-3-925X740.webp",
        "width": 925,
        "height": 740
      },
      {
        "angle": "side",
        "localPath": "/cars/glanza/side.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/glanza-v3/exterior/exterior-feature-2-925X740.webp",
        "width": 925,
        "height": 740
      }
    ]
  },
  "urban-cruiser-taisor": {
    "slug": "urban-cruiser-taisor",
    "oemId": "toyota",
    "oemName": "Toyota",
    "name": "Urban Cruiser Taisor",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/urban-cruiser-taisor.webp",
    "sourceUrl": "https://static3.toyotabharat.com/images/showroom/d27/banner/urbancruiser-taisor-banner-1920x807.webp",
    "width": 1200,
    "height": 504,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/urban-cruiser-taisor/front.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/d27/section-titles/d27_Make_Your_Thrills_1920x800px.webp",
        "width": 1280,
        "height": 534
      },
      {
        "angle": "interior",
        "localPath": "/cars/urban-cruiser-taisor/interior.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/d27/section-titles/d-27_interior_Comfort_cross_1920x800px.webp",
        "width": 1280,
        "height": 468
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/urban-cruiser-taisor/lifestyle.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/d27/section-titles/d27_Make_Your-Freedom_red_1920x800px.webp",
        "width": 1280,
        "height": 534
      },
      {
        "angle": "side",
        "localPath": "/cars/urban-cruiser-taisor/side.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/form/like.webp",
        "width": 1280,
        "height": 534
      }
    ]
  },
  "rumion": {
    "slug": "rumion",
    "oemId": "toyota",
    "oemName": "Toyota",
    "name": "Rumion",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/rumion.webp",
    "sourceUrl": "https://static3.toyotabharat.com/images/showroom/rumion/car-color/monotone/midnight-black.webp",
    "width": 1190,
    "height": 430,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/rumion/front.webp",
        "sourceUrl": "https://static.toyotabharat.com/images/showroom/rumion/car-color/monotone/enticing-silver.webp",
        "width": 1190,
        "height": 430
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/rumion/lifestyle.webp",
        "sourceUrl": "https://static.toyotabharat.com/images/showroom/rumion/car-color/monotone/cafe-white.webp",
        "width": 1190,
        "height": 430
      },
      {
        "angle": "rear",
        "localPath": "/cars/rumion/rear.webp",
        "sourceUrl": "https://static.toyotabharat.com/images/showroom/rumion/car-color/monotone/spunky-blue.webp",
        "width": 1190,
        "height": 430
      },
      {
        "angle": "side",
        "localPath": "/cars/rumion/side.webp",
        "sourceUrl": "https://static.toyotabharat.com/images/showroom/rumion/car-color/monotone/rustic-brown.webp",
        "width": 1190,
        "height": 430
      }
    ]
  },
  "urban-cruiser-hyryder": {
    "slug": "urban-cruiser-hyryder",
    "oemId": "toyota",
    "oemName": "Toyota",
    "name": "Urban Cruiser Hyryder",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/urban-cruiser-hyryder.webp",
    "sourceUrl": "https://static3.toyotabharat.com/images/showroom/urbancruiser-hyryder/colors/sporting-red-midnight-black.webp",
    "width": 1190,
    "height": 430,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/urban-cruiser-hyryder/front.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/urbancruiser-hyryder/exterior/exterior-1.webp",
        "width": 980,
        "height": 650
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/urban-cruiser-hyryder/lifestyle.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/urbancruiser-hyryder/colors/sporting-red-midnight-black.webp",
        "width": 1190,
        "height": 430
      },
      {
        "angle": "rear",
        "localPath": "/cars/urban-cruiser-hyryder/rear.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/urbancruiser-hyryder/colors/sporting-red-midnight-black.webp",
        "width": 1190,
        "height": 430
      },
      {
        "angle": "side",
        "localPath": "/cars/urban-cruiser-hyryder/side.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/urbancruiser-hyryder/colors/sporting-red-midnight-black.webp",
        "width": 1190,
        "height": 430
      }
    ]
  },
  "innova-hycross": {
    "slug": "innova-hycross",
    "oemId": "toyota",
    "oemName": "Toyota",
    "name": "Innova Hycross",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/innova-hycross.webp",
    "sourceUrl": "https://static3.toyotabharat.com/images/showroom/innova-hycross-v2/launch-hero-kv2-wide-3102x1350.webp",
    "width": 1280,
    "height": 558,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/innova-hycross/front.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/innova-hycross-v2/acc-front-bumper-lower-garnish-720x405.webp",
        "width": 720,
        "height": 406
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/innova-hycross/lifestyle.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/innova-hycross-v2/launch-hero-kv2-wide-3102x1350.webp",
        "width": 1280,
        "height": 558
      },
      {
        "angle": "rear",
        "localPath": "/cars/innova-hycross/rear.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/innova-hycross-v2/acc-front-under-run-720x405.webp",
        "width": 720,
        "height": 406
      },
      {
        "angle": "side",
        "localPath": "/cars/innova-hycross/side.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/innova-hycross-v2/acc-front-grille-upper-garnish-v2-720x405.webp",
        "width": 720,
        "height": 406
      }
    ]
  },
  "innova-crysta": {
    "slug": "innova-crysta",
    "oemId": "toyota",
    "oemName": "Toyota",
    "name": "Innova Crysta",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/innova-crysta.webp",
    "sourceUrl": "https://static3.toyotabharat.com/images/showroom/innova-mmc/gallery03-646x405.webp",
    "width": 646,
    "height": 402,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/innova-crysta/front.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/innova-mmc/gallery03-646x405.webp",
        "width": 646,
        "height": 402
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/innova-crysta/lifestyle.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/innova-mmc/gallery02-646x405.webp",
        "width": 646,
        "height": 402
      },
      {
        "angle": "rear",
        "localPath": "/cars/innova-crysta/rear.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/innova-mmc/unrivaled-upgrades-banner02-1600x1000.webp",
        "width": 646,
        "height": 402
      },
      {
        "angle": "side",
        "localPath": "/cars/innova-crysta/side.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/innova-mmc/gallery04-646x405.webp",
        "width": 646,
        "height": 402
      }
    ]
  },
  "urban-cruiser-ebella": {
    "slug": "urban-cruiser-ebella",
    "oemId": "toyota",
    "oemName": "Toyota",
    "name": "Urban Cruiser Ebella",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/urban-cruiser-ebella.webp",
    "sourceUrl": "https://static3.toyotabharat.com/images/showroom/a32/colors/Artic-White-MT-1050x350.webp",
    "width": 1200,
    "height": 676,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/urban-cruiser-ebella/front.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/a32/a32-banner-4000x2250.webp",
        "width": 1050,
        "height": 530
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/urban-cruiser-ebella/lifestyle.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/a32/hero-kv-1.webp",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "rear",
        "localPath": "/cars/urban-cruiser-ebella/rear.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/a32/colors/Grandeur-Grey-MT-1050x350.webp",
        "width": 1050,
        "height": 530
      },
      {
        "angle": "side",
        "localPath": "/cars/urban-cruiser-ebella/side.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/a32/colors/Bluish-Black-MT-1050x350.webp",
        "width": 1050,
        "height": 530
      }
    ]
  },
  "hilux": {
    "slug": "hilux",
    "oemId": "toyota",
    "oemName": "Toyota",
    "name": "Hilux",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/hilux.webp",
    "sourceUrl": "https://static3.toyotabharat.com/images/showroom/hilux-v1/colors/car-sulphur-metallic-1349x759.webp",
    "width": 580,
    "height": 330,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/hilux/front.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/hilux-v1/exterior/img-exterior-feature-02.webp",
        "width": 1280,
        "height": 974
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/hilux/lifestyle.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/hilux-v1/exterior/img-exterior-feature-05.webp",
        "width": 875,
        "height": 550
      },
      {
        "angle": "rear",
        "localPath": "/cars/hilux/rear.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/hilux-v1/exterior/img-exterior-feature-04.webp",
        "width": 875,
        "height": 550
      },
      {
        "angle": "side",
        "localPath": "/cars/hilux/side.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/hilux-v1/exterior/img-exterior-feature-03.webp",
        "width": 875,
        "height": 550
      }
    ]
  },
  "fortuner": {
    "slug": "fortuner",
    "oemId": "toyota",
    "oemName": "Toyota",
    "name": "Fortuner",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/fortuner.webp",
    "sourceUrl": "https://static.toyotabharat.com/images/showroom/fortuner/apply-for-loan-banner-fortuner-1920x807.webp",
    "width": 1200,
    "height": 600,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/fortuner/front.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/fortuner/fortuner-mmc/fortuner-gallery02.webp",
        "width": 689,
        "height": 322
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/fortuner/lifestyle.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/fortuner/fortuner-mmc/fortuner-gallery01.webp",
        "width": 660,
        "height": 670
      },
      {
        "angle": "rear",
        "localPath": "/cars/fortuner/rear.webp",
        "sourceUrl": "https://static.toyotabharat.com/images/showroom/fortuner/fortuner-mmc/fortuner-exterior-feature01.webp",
        "width": 1280,
        "height": 538
      },
      {
        "angle": "side",
        "localPath": "/cars/fortuner/side.webp",
        "sourceUrl": "https://static.toyotabharat.com/images/showroom/fortuner/fortuner-mmc/color-bg.webp",
        "width": 689,
        "height": 322
      }
    ]
  },
  "fortuner-legender": {
    "slug": "fortuner-legender",
    "oemId": "toyota",
    "oemName": "Toyota",
    "name": "Fortuner Legender",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/fortuner-legender.webp",
    "sourceUrl": "",
    "width": 660,
    "height": 320,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/fortuner-legender/front.webp",
        "sourceUrl": "",
        "width": 660,
        "height": 670
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/fortuner-legender/lifestyle.webp",
        "sourceUrl": "",
        "width": 1280,
        "height": 538
      },
      {
        "angle": "rear",
        "localPath": "/cars/fortuner-legender/rear.webp",
        "sourceUrl": "",
        "width": 660,
        "height": 320
      },
      {
        "angle": "side",
        "localPath": "/cars/fortuner-legender/side.webp",
        "sourceUrl": "",
        "width": 660,
        "height": 320
      }
    ]
  },
  "camry": {
    "slug": "camry",
    "oemId": "toyota",
    "oemName": "Toyota",
    "name": "Camry",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/camry.webp",
    "sourceUrl": "",
    "width": 1280,
    "height": 538,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/camry/front.webp",
        "sourceUrl": "",
        "width": 1280,
        "height": 538
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/camry/lifestyle.webp",
        "sourceUrl": "",
        "width": 1280,
        "height": 452
      },
      {
        "angle": "rear",
        "localPath": "/cars/camry/rear.webp",
        "sourceUrl": "",
        "width": 1199,
        "height": 478
      },
      {
        "angle": "side",
        "localPath": "/cars/camry/side.webp",
        "sourceUrl": "",
        "width": 1280,
        "height": 538
      }
    ]
  },
  "vellfire": {
    "slug": "vellfire",
    "oemId": "toyota",
    "oemName": "Toyota",
    "name": "Vellfire",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/vellfire.webp",
    "sourceUrl": "",
    "width": 831,
    "height": 568,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/vellfire/front.webp",
        "sourceUrl": "",
        "width": 640,
        "height": 500
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/vellfire/lifestyle.webp",
        "sourceUrl": "",
        "width": 780,
        "height": 400
      },
      {
        "angle": "rear",
        "localPath": "/cars/vellfire/rear.webp",
        "sourceUrl": "",
        "width": 1024,
        "height": 520
      },
      {
        "angle": "side",
        "localPath": "/cars/vellfire/side.webp",
        "sourceUrl": "",
        "width": 579,
        "height": 376
      }
    ]
  },
  "land-cruiser-300": {
    "slug": "land-cruiser-300",
    "oemId": "toyota",
    "oemName": "Toyota",
    "name": "Land Cruiser 300",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/land-cruiser-300.webp",
    "sourceUrl": "https://static3.toyotabharat.com/images/showroom/lc300/grs-image-1.webp",
    "width": 1200,
    "height": 562,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/land-cruiser-300/front.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/lc300/lc300-ext-body-desktop-900x600.webp",
        "width": 900,
        "height": 600
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/land-cruiser-300/lifestyle.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/lc300/lc300-360-section-image-desktop-1920x1080.webp",
        "width": 1280,
        "height": 712
      },
      {
        "angle": "rear",
        "localPath": "/cars/land-cruiser-300/rear.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/lc300/lc300-ext-gallery-02-1800x800.webp",
        "width": 1280,
        "height": 568
      },
      {
        "angle": "side",
        "localPath": "/cars/land-cruiser-300/side.webp",
        "sourceUrl": "https://static3.toyotabharat.com/images/showroom/lc300/lc300-ext-gallery-01-1800x800.webp",
        "width": 1280,
        "height": 562
      }
    ]
  },
  "comet-ev": {
    "slug": "comet-ev",
    "oemId": "mg",
    "oemName": "JSW MG Motor",
    "name": "Comet EV",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/comet-ev.webp",
    "sourceUrl": "https://mgmotor.scene7.com/is/image/mgmotor/hd-img-dsc-068?wid=1200&fmt=webp-alpha&resMode=bisharp&fit=constrain&qlt=90",
    "width": 1200,
    "height": 676,
    "angles": [
      {
        "angle": "lifestyle",
        "localPath": "/cars/comet-ev/lifestyle.webp",
        "sourceUrl": "https://mgmotor.scene7.com/is/image/mgmotor/hd-img-dsc-072?wid=1200&fmt=webp-alpha&resMode=bisharp&fit=constrain&qlt=90",
        "width": 480,
        "height": 306
      }
    ]
  },
  "astor": {
    "slug": "astor",
    "oemId": "mg",
    "oemName": "JSW MG Motor",
    "name": "Astor",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/astor.webp",
    "sourceUrl": "https://mgmotor.scene7.com/is/image/mgmotor/hd-img-dsc-053?wid=1200&fmt=webp-alpha&resMode=bisharp&fit=constrain&qlt=90",
    "width": 1200,
    "height": 676,
    "angles": [
      {
        "angle": "lifestyle",
        "localPath": "/cars/astor/lifestyle.webp",
        "sourceUrl": "https://mgmotor.scene7.com/is/image/mgmotor/hd-img-dsc-060?wid=1200&fmt=webp-alpha&resMode=bisharp&fit=constrain&qlt=90",
        "width": 1200,
        "height": 676
      }
    ]
  },
  "hector": {
    "slug": "hector",
    "oemId": "mg",
    "oemName": "JSW MG Motor",
    "name": "Hector",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/hector.webp",
    "sourceUrl": "https://mgmotor.scene7.com/is/image/mgmotor/hd-img-dsc-052?wid=1200&fmt=webp-alpha&resMode=bisharp&fit=constrain&qlt=90",
    "width": 1200,
    "height": 676,
    "angles": [
      {
        "angle": "lifestyle",
        "localPath": "/cars/hector/lifestyle.webp",
        "sourceUrl": "https://mgmotor.scene7.com/is/image/mgmotor/hd-img-dsc-059?wid=1200&fmt=webp-alpha&resMode=bisharp&fit=constrain&qlt=90",
        "width": 1200,
        "height": 676
      }
    ]
  },
  "windsor-ev": {
    "slug": "windsor-ev",
    "oemId": "mg",
    "oemName": "JSW MG Motor",
    "name": "Windsor EV",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/windsor-ev.webp",
    "sourceUrl": "https://mgmotor.scene7.com/is/image/mgmotor/hd-img-dsc-055?wid=1200&fmt=webp-alpha&resMode=bisharp&fit=constrain&qlt=90",
    "width": 1200,
    "height": 676,
    "angles": [
      {
        "angle": "lifestyle",
        "localPath": "/cars/windsor-ev/lifestyle.webp",
        "sourceUrl": "https://mgmotor.scene7.com/is/image/mgmotor/001-kmi-indulge-success?wid=1200&fmt=webp-alpha&resMode=bisharp&fit=constrain&qlt=90",
        "width": 1200,
        "height": 662
      }
    ]
  },
  "zs-ev": {
    "slug": "zs-ev",
    "oemId": "mg",
    "oemName": "JSW MG Motor",
    "name": "ZS EV",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/zs-ev.webp",
    "sourceUrl": "https://mgmotor.scene7.com/is/image/mgmotor/hd-img-dsc-069?wid=1200&fmt=webp-alpha&resMode=bisharp&fit=constrain&qlt=90",
    "width": 1200,
    "height": 676,
    "angles": []
  },
  "hector-plus": {
    "slug": "hector-plus",
    "oemId": "mg",
    "oemName": "JSW MG Motor",
    "name": "Hector Plus",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/hector-plus.webp",
    "sourceUrl": "https://mgmotor.scene7.com/is/image/mgmotor/mgi-hector-ext-0001?wid=1200&fmt=webp-alpha&resMode=bisharp&fit=constrain&qlt=90",
    "width": 1200,
    "height": 642,
    "angles": []
  },
  "hector-tomahawk-ev": {
    "slug": "hector-tomahawk-ev",
    "oemId": "mg",
    "oemName": "JSW MG Motor",
    "name": "Hector Tomahawk EV",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/hector-tomahawk-ev.webp",
    "sourceUrl": "https://mgmotor.scene7.com/is/image/mgmotor/004-khaki-green-s-black-image?wid=1200&fmt=webp-alpha&resMode=bisharp&fit=constrain&qlt=90",
    "width": 1200,
    "height": 676,
    "angles": []
  },
  "hector-tomahawk-phev": {
    "slug": "hector-tomahawk-phev",
    "oemId": "mg",
    "oemName": "JSW MG Motor",
    "name": "Hector Tomahawk PHEV",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/hector-tomahawk-phev.webp",
    "sourceUrl": "https://mgmotor.scene7.com/is/image/mgmotor/006-hw-phev-turquoise-green?wid=1200&fmt=webp-alpha&resMode=bisharp&fit=constrain&qlt=90",
    "width": 1200,
    "height": 676,
    "angles": []
  },
  "majestor": {
    "slug": "majestor",
    "oemId": "mg",
    "oemName": "JSW MG Motor",
    "name": "Majestor",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/majestor.webp",
    "sourceUrl": "https://mgmotor.scene7.com/is/image/mgmotor/hd-img-dsc-051?wid=1200&fmt=webp-alpha&resMode=bisharp&fit=constrain&qlt=90",
    "width": 1200,
    "height": 676,
    "angles": [
      {
        "angle": "lifestyle",
        "localPath": "/cars/majestor/lifestyle.webp",
        "sourceUrl": "https://mgmotor.scene7.com/is/image/mgmotor/hd-img-dsc-058?wid=1200&fmt=webp-alpha&resMode=bisharp&fit=constrain&qlt=90",
        "width": 1200,
        "height": 676
      }
    ]
  },
  "cyberster": {
    "slug": "cyberster",
    "oemId": "mg",
    "oemName": "JSW MG Motor",
    "name": "Cyberster",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/cyberster.webp",
    "sourceUrl": "https://mgmotor.scene7.com/is/image/mgmotor/cyberster-day-full?fmt=webp-alpha&resMode=bisharp&fit=constrain&qlt=90&wid=1600",
    "width": 1200,
    "height": 688,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/cyberster/front.webp",
        "sourceUrl": "https://mgmotor.scene7.com/is/image/mgmotor/cyberter-night-full?fmt=webp-alpha&resMode=bisharp&fit=constrain&qlt=90&wid=1600",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/cyberster/lifestyle.webp",
        "sourceUrl": "https://mgmotor.scene7.com/is/image/mgmotor/cyberster-day-full?fmt=webp-alpha&resMode=bisharp&fit=constrain&qlt=90&wid=1600",
        "width": 1200,
        "height": 688
      }
    ]
  },
  "sonet": {
    "slug": "sonet",
    "oemId": "kia",
    "oemName": "Kia",
    "name": "Sonet",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/sonet.webp",
    "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/images/home/Banner_sonet_1920x1080_homepage_v3.jpg",
    "width": 1280,
    "height": 720,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/sonet/front.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/images/360vr/sonet/sxw5k2g1uhh078/exterior/gb2/09-d.png",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "side",
        "localPath": "/cars/sonet/side.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/showroom/sonet/slider/new/carshot.jpg",
        "width": 656,
        "height": 400
      },
      {
        "angle": "rear",
        "localPath": "/cars/sonet/rear.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/showroom/sonet/slider/new/range-d.jpg",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/sonet/lifestyle.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/showroom/sonet/slider/caurosel/1920x1080_2_1.jpg",
        "width": 1280,
        "height": 720
      }
    ]
  },
  "syros": {
    "slug": "syros",
    "oemId": "kia",
    "oemName": "Kia",
    "name": "Syros",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/syros.webp",
    "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/images/360vr/syros/8ww5k2g1upp121/exterior/ebb/09-d.png",
    "width": 1280,
    "height": 640,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/syros/front.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/syros/new/B-NCAP.jpg",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "side",
        "localPath": "/cars/syros/side.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/syros/new/Ex_Mout_lamp_d.jpg",
        "width": 1280,
        "height": 400
      },
      {
        "angle": "rear",
        "localPath": "/cars/syros/rear.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/syros/new/Ex_sidedoor_m_1.jpg",
        "width": 1280,
        "height": 1280
      },
      {
        "angle": "interior",
        "localPath": "/cars/syros/interior.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/syros/new/Ex_sidedoor_d_1.jpg",
        "width": 1280,
        "height": 400
      }
    ]
  },
  "syros-ev": {
    "slug": "syros-ev",
    "oemId": "kia",
    "oemName": "Kia",
    "name": "Syros EV",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/syros-ev.webp",
    "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/images/our-vehicles/syros_ev/main_d.png",
    "width": 1280,
    "height": 720,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/syros-ev/front.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/images/360vr/syros_ev/8bw5zhz7zpp078/exterior/ism/09-d.png",
        "width": 1280,
        "height": 640
      },
      {
        "angle": "side",
        "localPath": "/cars/syros-ev/side.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/images/our-vehicles/syros_ev/section2/Superior_Performance.jpeg",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "rear",
        "localPath": "/cars/syros-ev/rear.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/images/our-vehicles/syros_ev/section2/SuperiorOwnership.jpg",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/syros-ev/lifestyle.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/images/our-vehicles/syros_ev/section2/Superior_Comfort.jpeg",
        "width": 1280,
        "height": 720
      }
    ]
  },
  "carens": {
    "slug": "carens",
    "oemId": "kia",
    "oemName": "Kia",
    "name": "Carens",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/carens.webp",
    "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/carens/showroom/CarensPremium.jpg",
    "width": 1280,
    "height": 720,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/carens/front.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/images/360vr/carens/tyw7d6617dd408/exterior/mpb/09-d.png",
        "width": 1280,
        "height": 640
      },
      {
        "angle": "side",
        "localPath": "/cars/carens/side.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/showroom/Carens/Exterior/Desktop/Ex1-d.jpg",
        "width": 1280,
        "height": 400
      },
      {
        "angle": "rear",
        "localPath": "/cars/carens/rear.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/showroom/Carens/Exterior/Desktop/exterior-slide_4.jpg",
        "width": 1280,
        "height": 400
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/carens/lifestyle.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/showroom/Carens/Exterior/Desktop/Ex3-d.jpg",
        "width": 1280,
        "height": 400
      }
    ]
  },
  "seltos": {
    "slug": "seltos",
    "oemId": "kia",
    "oemName": "Kia",
    "name": "Seltos",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/seltos.webp",
    "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/new-seltos/showroom/main_d.png",
    "width": 1280,
    "height": 720,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/seltos/front.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/new-seltos/showroom/section/section_2_1.png",
        "width": 1000,
        "height": 500
      },
      {
        "angle": "side",
        "localPath": "/cars/seltos/side.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/new-seltos/showroom/section/section_3.png",
        "width": 1000,
        "height": 500
      },
      {
        "angle": "rear",
        "localPath": "/cars/seltos/rear.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/new-seltos/showroom/section/section_4_1.png",
        "width": 1000,
        "height": 500
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/seltos/lifestyle.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/new-seltos/showroom/gtx-o/pc-1.jpg",
        "width": 1280,
        "height": 540
      }
    ]
  },
  "carens-clavis": {
    "slug": "carens-clavis",
    "oemId": "kia",
    "oemName": "Kia",
    "name": "Carens Clavis",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/carens-clavis.webp",
    "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/images/360vr/clavis/tyw7k8g18tt192/exterior/mpb/07-d.png",
    "width": 1280,
    "height": 640,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/carens-clavis/front.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/kia-clavis/clavis_d.jpg",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "side",
        "localPath": "/cars/carens-clavis/side.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/images/360vr/clavis/tyw7k8g1utt202/exterior/isg/09-d.png",
        "width": 1280,
        "height": 640
      },
      {
        "angle": "rear",
        "localPath": "/cars/carens-clavis/rear.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/kia-clavis/kv-d.png",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/carens-clavis/lifestyle.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/showroom/cng/clavis_desktop_cng.png",
        "width": 1280,
        "height": 720
      }
    ]
  },
  "carens-clavis-ev": {
    "slug": "carens-clavis-ev",
    "oemId": "kia",
    "oemName": "Kia",
    "name": "Carens Clavis EV",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/carens-clavis-ev.webp",
    "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/kia-carens-clavis-ev/showroom/s-2/Clavis_D_EV.jpg",
    "width": 1280,
    "height": 720,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/carens-clavis-ev/front.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/kia-carens-clavis-ev/showroom/s-2/Clavis_M_EV.jpg",
        "width": 1280,
        "height": 2276
      },
      {
        "angle": "side",
        "localPath": "/cars/carens-clavis-ev/side.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/kia-carens-clavis-ev/showroom/s-3/ev-chager.png",
        "width": 600,
        "height": 800
      },
      {
        "angle": "rear",
        "localPath": "/cars/carens-clavis-ev/rear.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/kia-carens-clavis-ev/showroom/s-3/s3-2.png",
        "width": 600,
        "height": 800
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/carens-clavis-ev/lifestyle.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/kia-carens-clavis-ev/showroom/s-3/s3-3.png",
        "width": 600,
        "height": 800
      }
    ]
  },
  "sorento": {
    "slug": "sorento",
    "oemId": "kia",
    "oemName": "Kia",
    "name": "Sorento",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/sorento.webp",
    "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/images/360vr/sorento/5gw7d5g1fev1ee018/exterior/mpb/09-d.png",
    "width": 1280,
    "height": 640,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/sorento/front.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/images/our-vehicles/sonetro/showroom/blackline-features/new/desktop_banner2.png",
        "width": 1280,
        "height": 444
      },
      {
        "angle": "side",
        "localPath": "/cars/sorento/side.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/images/our-vehicles/sonetro/showroom/blackline-features/new/Black_Premium_Crystal_Cut_Alloy_Wheels1.png",
        "width": 750,
        "height": 550
      },
      {
        "angle": "rear",
        "localPath": "/cars/sorento/rear.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/images/our-vehicles/sonetro/showroom/blackline-features/new/Black_High_Gloss_Radiator_Grille.png",
        "width": 750,
        "height": 550
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/sorento/lifestyle.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/images/our-vehicles/sonetro/showroom/blackline-features/new/Black_Matte_Fender_Garnish.png",
        "width": 750,
        "height": 550
      }
    ]
  },
  "carnival": {
    "slug": "carnival",
    "oemId": "kia",
    "oemName": "Kia",
    "name": "Carnival",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/carnival.webp",
    "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/images/360vr/carnival/8tb72hc5jgg000/exterior/gwp/09-d.png",
    "width": 1280,
    "height": 640,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/carnival/front.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/carnival/banner/B-1-d.jpg",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "side",
        "localPath": "/cars/carnival/side.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/carnival/banner/main-1-d.jpg",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "rear",
        "localPath": "/cars/carnival/rear.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/carnival/banner/sec-slier.jpg",
        "width": 1280,
        "height": 2276
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/carnival/lifestyle.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/carnival/banner/430x400.jpg",
        "width": 430,
        "height": 400
      }
    ]
  },
  "ev6": {
    "slug": "ev6",
    "oemId": "kia",
    "oemName": "Kia",
    "name": "EV6",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/ev6.webp",
    "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/showroom/ev6/prebooking/1920x1080-carousel-01.jpg",
    "width": 1280,
    "height": 720,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/ev6/front.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/showroom/ev6/meet/sec1/kv_1_d.jpg",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "side",
        "localPath": "/cars/ev6/side.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/images/360vr/ev6/asw5ycz7zkk876/exterior/swp/09-d.png",
        "width": 1280,
        "height": 640
      },
      {
        "angle": "rear",
        "localPath": "/cars/ev6/rear.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/showroom/ev6/meet/sec1/kv_2_d.jpg",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/ev6/lifestyle.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/showroom/ev6/meet/sec1/kv_3_d.jpg",
        "width": 1280,
        "height": 720
      }
    ]
  },
  "ev9": {
    "slug": "ev9",
    "oemId": "kia",
    "oemName": "Kia",
    "name": "EV9",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/ev9.webp",
    "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/showroom/ev9/show/s2-1-d.jpg",
    "width": 1280,
    "height": 720,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/ev9/front.webp",
        "sourceUrl": "https://www.kia.com/content/dam/kia2/in/en/our-vehicles/showroom/ev9/show/s1-1-d.jpg",
        "width": 1280,
        "height": 720
      }
    ]
  },
  "amaze": {
    "slug": "amaze",
    "oemId": "honda",
    "oemName": "Honda",
    "name": "Amaze",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/amaze.webp",
    "sourceUrl": "https://www.hondacarindia.com/web-data/home/banner/03122026_AMAZE_Rush_Dec_1440x604_new.jpeg",
    "width": 1280,
    "height": 536,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/amaze/front.webp",
        "sourceUrl": "https://www.hondacarindia.com/web-data/home/banner/carModel/newamaze_cng_14April_desktop.jpg",
        "width": 1280,
        "height": 680
      },
      {
        "angle": "side",
        "localPath": "/cars/amaze/side.webp",
        "sourceUrl": "https://www.hondacarindia.com/web-data/models/2025/amaze/exterior/crystal_black_pearl/amaze_black_360_desk_00009_new.png",
        "width": 700,
        "height": 354
      },
      {
        "angle": "rear",
        "localPath": "/cars/amaze/rear.webp",
        "sourceUrl": "https://www.hondacarindia.com/web-data/models/reasonToChoose/newAmaze/BNCAP_desktop_28Nov25.png",
        "width": 1280,
        "height": 418
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/amaze/lifestyle.webp",
        "sourceUrl": "https://www.hondacarindia.com/web-data/models/2024/newAmaze/Honda sensing/newAmazeHondaSensing_new11.jpg",
        "width": 1280,
        "height": 418
      }
    ]
  },
  "elevate": {
    "slug": "elevate",
    "oemId": "honda",
    "oemName": "Honda",
    "name": "Elevate",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/elevate.webp",
    "sourceUrl": "https://www.hondacarindia.com/web-data/home/banner/03122026_ELEVATE_Rush_Dec_1440x604.jpg",
    "width": 1280,
    "height": 536,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/elevate/front.webp",
        "sourceUrl": "https://www.hondacarindia.com/web-data/models/2026/NewElevate/Card Component/Exterior/mesh-grill_desktop.jpg",
        "width": 680,
        "height": 384
      },
      {
        "angle": "rear",
        "localPath": "/cars/elevate/rear.webp",
        "sourceUrl": "https://www.hondacarindia.com/web-data/models/2026/NewElevate/Card Component/Exterior/tailamps_desktop.jpg",
        "width": 680,
        "height": 384
      },
      {
        "angle": "side",
        "localPath": "/cars/elevate/side.webp",
        "sourceUrl": "https://www.hondacarindia.com/web-data/models/2026/NewElevate/Card Component/Exterior/light_desktop.jpg",
        "width": 680,
        "height": 384
      },
      {
        "angle": "interior",
        "localPath": "/cars/elevate/interior.webp",
        "sourceUrl": "https://www.hondacarindia.com/web-data/models/2026/NewElevate/Card Component/Exterior/headlamps_desktop.jpg",
        "width": 680,
        "height": 384
      }
    ]
  },
  "city": {
    "slug": "city",
    "oemId": "honda",
    "oemName": "Honda",
    "name": "City",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/city.webp",
    "sourceUrl": "https://www.hondacarindia.com/web-data/models/carModelImage/modelimages2026/city.png",
    "width": 792,
    "height": 390,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/city/front.webp",
        "sourceUrl": "https://www.hondacarindia.com/web-data/home/banner/honda_city_desk_model2.jpg",
        "width": 1280,
        "height": 640
      }
    ]
  },
  "alpha-ev": {
    "slug": "alpha-ev",
    "oemId": "honda",
    "oemName": "Honda",
    "name": "Alpha EV",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/alpha-ev.webp",
    "sourceUrl": "https://www.hondacarindia.com/web-data/models/carModelImage/modelimages2026/alpha_v1.png",
    "width": 792,
    "height": 390,
    "angles": []
  },
  "city-e-hev": {
    "slug": "city-e-hev",
    "oemId": "honda",
    "oemName": "Honda",
    "name": "City e:HEV",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/city-e-hev.webp",
    "sourceUrl": "https://www.hondacarindia.com/web-data/models/2026/hondaCity/Card Component/desktop/Exterior/AR_AD_MAR_26_HONDA_CITY_e-HEV_FACE_LIFT_FRONT_LOOK_WITH_GRILLE_03_a.jpg",
    "width": 1280,
    "height": 720,
    "angles": [
      {
        "angle": "rear",
        "localPath": "/cars/city-e-hev/rear.webp",
        "sourceUrl": "https://www.hondacarindia.com/web-data/models/2026/hondaCity/Card Component/desktop/Exterior/AR_AD_MAR_26_HONDA_CITY_e-HEV_FACE_LIFT_REAR_LOOK_03.jpg",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "side",
        "localPath": "/cars/city-e-hev/side.webp",
        "sourceUrl": "https://www.hondacarindia.com/web-data/models/2026/hondaCity/Card Component/desktop/Exterior/AR-AM-Honda-facelift-e-hev-Alloy-shot-2026-v4.jpg",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "front",
        "localPath": "/cars/city-e-hev/front.webp",
        "sourceUrl": "https://www.hondacarindia.com/web-data/models/2026/hondaCity/Card Component/desktop/Exterior/AR_AD_MAR_26_HONDA_CITY_e-HEV_FACE_LIFT_REAR_LIGHT_3K_03.jpg",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/city-e-hev/lifestyle.webp",
        "sourceUrl": "https://www.hondacarindia.com/web-data/models/2026/hondaCity/Card Component/desktop/Honda Sensing/AR_AD_MAR_26_HONDA_CITY_e-HEV_FACE_LIFT_CMBS_6K_02.jpg",
        "width": 1280,
        "height": 720
      }
    ]
  },
  "kylaq": {
    "slug": "kylaq",
    "oemId": "skoda",
    "oemName": "Škoda",
    "name": "Kylaq",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/kylaq.webp",
    "sourceUrl": "https://cdn.skoda-auto.com/images/external/8f3dd81e2e781dd0629da99e63974018/DerivativeIntroductionModule/5a951b0ab6cac56743ff19c8aecb9702faaebc947a527a3cae471ee797a70899/Default_bp1440_1.webp",
    "width": 1280,
    "height": 618,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/kylaq/front.webp",
        "sourceUrl": "https://cdn.skoda-auto.com/images/sites/enin-v2/48d683e9-97fc-46b6-84b2-1d5ae77e7d2d/2e697b08c51dab2a5e380f0bbce1b60d/ModelCharacterGalleryModule/b1495230eecad41e612cc0f8ebe3f7201e934991273aaaf8cc61493dd56240e4/Default_bp1440_1.webp",
        "width": 1280,
        "height": 640
      },
      {
        "angle": "side",
        "localPath": "/cars/kylaq/side.webp",
        "sourceUrl": "https://cdn.skoda-auto.com/images/sites/enin-v2/c45f6210-1a96-4201-820d-865c8874e350/02cde08beacd3213d851767a237d0539/LatestAwardsModule/e597de1fb9e9b22fd2b15384d0164b45/3fea814c01e45c4569011e99a6c5b6b08c48afd4c0f070d7d9832730c166542a/Default_bp1440_1.webp",
        "width": 474,
        "height": 268
      },
      {
        "angle": "rear",
        "localPath": "/cars/kylaq/rear.webp",
        "sourceUrl": "https://cdn.skoda-auto.com/images/sites/enin-v2/4543152d-3892-4cb3-b9cf-314009172362/931bd808fc79181aca4d0692c2f0dc5a/TilesModule/755eb5e2ad4f86e91c72749f1e91bcc1/f7c606631a9d156abe54c0b9ff14525388c1384314a30056b8e11f8a09fde2b3/Default_bp1440_1.webp",
        "width": 725,
        "height": 304
      }
    ]
  },
  "slavia": {
    "slug": "slavia",
    "oemId": "skoda",
    "oemName": "Škoda",
    "name": "Slavia",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/slavia.webp",
    "sourceUrl": "https://cdn.skoda-auto.com/images/external/30522f8df69b93aeb94dfbafdf51f1a9/DerivativeIntroductionModule/5a951b0ab6cac56743ff19c8aecb9702faaebc947a527a3cae471ee797a70899/Default_bp1440_1.webp",
    "width": 1280,
    "height": 616,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/slavia/front.webp",
        "sourceUrl": "https://cdn.skoda-auto.com/images/sites/enin-v2/3bd1fd2d-5e72-4fc2-9fe9-7ba26c7548e1/3d4269ca88a5d4e9eb6cff1e57ee1338/HighlightsModule/ef5b1d3c6935204272c6bd4203d6007b/8d877947c8f262e89e26454af0bdab8c2e94f5461154b19f8adfb4288c0a495b/Default_bp1440_1.webp",
        "width": 1280,
        "height": 346
      },
      {
        "angle": "side",
        "localPath": "/cars/slavia/side.webp",
        "sourceUrl": "https://cdn.skoda-auto.com/images/sites/enin-v2/f30a5c78-369b-4f2e-95e9-862ad7610639/e18e08637c9d4efd42b81f0e4ff89f36/ModelCharacterGalleryModule/b1495230eecad41e612cc0f8ebe3f7201e934991273aaaf8cc61493dd56240e4/Default_bp1440_1.webp",
        "width": 1280,
        "height": 640
      },
      {
        "angle": "rear",
        "localPath": "/cars/slavia/rear.webp",
        "sourceUrl": "https://cdn.skoda-auto.com/images/sites/enin-v2/4bdaec4f-300a-4721-bb0f-c4eff40438c8/ae054c461680ed61800f5b0be087d12d/LatestAwardsModule/e597de1fb9e9b22fd2b15384d0164b45/3fea814c01e45c4569011e99a6c5b6b08c48afd4c0f070d7d9832730c166542a/Default_bp1440_1.webp",
        "width": 474,
        "height": 268
      }
    ]
  },
  "kushaq": {
    "slug": "kushaq",
    "oemId": "skoda",
    "oemName": "Škoda",
    "name": "Kushaq",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/kushaq.webp",
    "sourceUrl": "https://cdn.skoda-auto.com/images/external/cdfd74ed29ab527a74dbdc55ec4c23cc/DerivativeIntroductionModule/5a951b0ab6cac56743ff19c8aecb9702faaebc947a527a3cae471ee797a70899/Default_bp1440_1.webp",
    "width": 1280,
    "height": 618,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/kushaq/front.webp",
        "sourceUrl": "https://cdn.skoda-auto.com/images/sites/enin-v2/7658180a-1b09-4fa9-9589-1bdec62794fa/49c8797f5aecdeb1d921fb193a7ed906/ModelCharacterGalleryModule/b1495230eecad41e612cc0f8ebe3f7201e934991273aaaf8cc61493dd56240e4/Default_bp1440_1.webp",
        "width": 1280,
        "height": 640
      },
      {
        "angle": "side",
        "localPath": "/cars/kushaq/side.webp",
        "sourceUrl": "https://cdn.skoda-auto.com/images/sites/enin-v2/bff0994a-950b-457c-ba7e-3601d3c8f779/17fe5534feb8ae7a99ff64acf9aca7fe/LatestAwardsModule/e597de1fb9e9b22fd2b15384d0164b45/3fea814c01e45c4569011e99a6c5b6b08c48afd4c0f070d7d9832730c166542a/Default_bp1440_1.webp",
        "width": 474,
        "height": 268
      }
    ]
  },
  "octavia-facelift": {
    "slug": "octavia-facelift",
    "oemId": "skoda",
    "oemName": "Škoda",
    "name": "Octavia Facelift",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Not published with active public photography on official Škoda India portal; typographic spec plate active."
  },
  "kodiaq": {
    "slug": "kodiaq",
    "oemId": "skoda",
    "oemName": "Škoda",
    "name": "Kodiaq",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/kodiaq.webp",
    "sourceUrl": "https://cdn.skoda-auto.com/images/external/73539dd2a2e313a0dd7746707da1337a/DerivativeIntroductionModule/5a951b0ab6cac56743ff19c8aecb9702faaebc947a527a3cae471ee797a70899/Default_bp1440_1.webp",
    "width": 1280,
    "height": 618,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/kodiaq/front.webp",
        "sourceUrl": "https://cdn.skoda-auto.com/images/sites/enin-v2/58327efc-9bcf-4104-820a-2c8f6c604feb/43e25a7fed72901bc19f244fb1ab698b/HighlightsModule/ef5b1d3c6935204272c6bd4203d6007b/8d877947c8f262e89e26454af0bdab8c2e94f5461154b19f8adfb4288c0a495b/Default_bp1440_1.webp",
        "width": 1280,
        "height": 346
      },
      {
        "angle": "side",
        "localPath": "/cars/kodiaq/side.webp",
        "sourceUrl": "https://cdn.skoda-auto.com/images/sites/enmaster-v2/0cb8756f-afb3-4ef0-88d1-d8357d35f829/abcbf064d7e25c5c7fea5e51daa9a8e9/TechnologyModule/d8ab7d014e9cd71253faa8c85cba2bfd5a02351bf0a2f00e4ec434a464845152/Default_bp1440_1.webp",
        "width": 1280,
        "height": 432
      },
      {
        "angle": "rear",
        "localPath": "/cars/kodiaq/rear.webp",
        "sourceUrl": "https://cdn.skoda-auto.com/images/sites/enin-v2/16d5b964-c565-4ae1-9124-6457e5ceff58/35c7d5e847282aa56f07f730fc69dcd9/ModelCharacterGalleryModule/b1495230eecad41e612cc0f8ebe3f7201e934991273aaaf8cc61493dd56240e4/Default_bp1440_1.webp",
        "width": 1280,
        "height": 640
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/kodiaq/lifestyle.webp",
        "sourceUrl": "https://cdn.skoda-auto.com/images/sites/enin-v2/11571d45-bf9a-465b-8400-fd15cad137a5/38f641f0822dd37ff1ad825d2f11f740/HighlightsModule/685106d543825796f9f55d44fec7a4b2/8d877947c8f262e89e26454af0bdab8c2e94f5461154b19f8adfb4288c0a495b/Default_bp1440_1.webp",
        "width": 740,
        "height": 476
      }
    ]
  },
  "octavia-rs": {
    "slug": "octavia-rs",
    "oemId": "skoda",
    "oemName": "Škoda",
    "name": "Octavia RS",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/octavia-rs.webp",
    "sourceUrl": "https://cdn.skoda-auto.com/images/external/0d8a8e77fa1e2356a17b38eeceba9b52/DerivativeIntroductionModule/5a951b0ab6cac56743ff19c8aecb9702faaebc947a527a3cae471ee797a70899/Default_bp1440_1.webp",
    "width": 1280,
    "height": 618,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/octavia-rs/front.webp",
        "sourceUrl": "https://cdn.skoda-auto.com/images/sites/enin-v2/dabcd284-9b62-44bc-b506-42a386ef36b2/36beaef6e9601e9ffc2ea39dfe35f33b/ModelCharacterGalleryModule/b1495230eecad41e612cc0f8ebe3f7201e934991273aaaf8cc61493dd56240e4/Default_bp1440_1.webp",
        "width": 1280,
        "height": 640
      },
      {
        "angle": "side",
        "localPath": "/cars/octavia-rs/side.webp",
        "sourceUrl": "https://cdn.skoda-auto.com/images/sites/enin-v2/c303031d-5276-46da-bd19-39c675e28900/62846f90ce4aa2eb1ffa69da089f99d2/HighlightsModule/685106d543825796f9f55d44fec7a4b2/8d877947c8f262e89e26454af0bdab8c2e94f5461154b19f8adfb4288c0a495b/Default_bp1440_1.webp",
        "width": 740,
        "height": 476
      },
      {
        "angle": "rear",
        "localPath": "/cars/octavia-rs/rear.webp",
        "sourceUrl": "https://cdn.skoda-auto.com/images/sites/enmaster-v2/0edd1b1d-6f72-49bb-9cc9-f046d47c68e7/71a8cfcc965bca12594f285785e0d7fd/TechnologyModule/d8ab7d014e9cd71253faa8c85cba2bfd5a02351bf0a2f00e4ec434a464845152/Default_bp1440_1.webp",
        "width": 1280,
        "height": 432
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/octavia-rs/lifestyle.webp",
        "sourceUrl": "https://cdn.skoda-auto.com/images/sites/encom-v2/78db7ea9-db48-41a3-a959-7115f5d3be5b/6a6f26d5b79647148c7fdde837ea69a9/HighlightsModule/277ab38f7ec73a92528906ec9b86b704/8d877947c8f262e89e26454af0bdab8c2e94f5461154b19f8adfb4288c0a495b/Default_bp1440_1.webp",
        "width": 755,
        "height": 500
      }
    ]
  },
  "kodiaq-rs": {
    "slug": "kodiaq-rs",
    "oemId": "skoda",
    "oemName": "Škoda",
    "name": "Kodiaq RS",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Not published with active public photography on official Škoda India portal; typographic spec plate active."
  },
  "kwid": {
    "slug": "kwid",
    "oemId": "renault",
    "oemName": "Renault",
    "name": "Kwid",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/kwid.webp",
    "sourceUrl": "https://cdn.group.renault.com/ren/in/kwid-my26/2560x1440_kv_2.jpg.ximg.large.webp/a3218070ed.webp",
    "width": 1280,
    "height": 720,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/kwid/front.webp",
        "sourceUrl": "https://www.renault.co.in/agg/vn/unique/ONE_DACIA_PP_XLARGE_DENSITY2/r_brandSite_carPicker_1.png?uri=https%3A%2F%2Fcdn.group.renault.com%2Fpackshots%2Frenault-kwid-bba-npi",
        "width": 978,
        "height": 652
      },
      {
        "angle": "side",
        "localPath": "/cars/kwid/side.webp",
        "sourceUrl": "https://www.renault.co.in/agg/vn/unique/ONE_DACIA_PP_LARGE_DENSITY2/r_brandSite_carPicker_1.png?uri=https%3A%2F%2Fcdn.group.renault.com%2Fpackshots%2Frenault-kwid-bba-npi",
        "width": 600,
        "height": 400
      },
      {
        "angle": "rear",
        "localPath": "/cars/kwid/rear.webp",
        "sourceUrl": "https://cdn.group.renault.com/ren/in/kwid-my26/2560x1440_kv_2.jpg.ximg.largex2.webp/a3218070ed.webp",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/kwid/lifestyle.webp",
        "sourceUrl": "https://cdn.group.renault.com/ren/in/kwid-my26/2560x1440_kv_2%20(1).jpg.ximg.medium.webp/0e2363a2af.webp",
        "width": 1024,
        "height": 1820
      }
    ]
  },
  "kiger": {
    "slug": "kiger",
    "oemId": "renault",
    "oemName": "Renault",
    "name": "Kiger",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/kiger.webp",
    "sourceUrl": "https://cdn.group.renault.com/ren/master/renault-new-cars/product-plans/kiger/ph2/overview/renault-kiger-ph2-overview-001-desktop.jpg.ximg.large.webp/2e6fcb6dc9.webp",
    "width": 1280,
    "height": 720,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/kiger/front.webp",
        "sourceUrl": "https://www.renault.co.in/agg/vn/unique/ONE_DACIA_PP_XLARGE_DENSITY2/r_brandSite_carPicker_1.png?uri=https%3A%2F%2Fcdn.group.renault.com%2Fpackshots%2Frenault-kiger-ph2",
        "width": 978,
        "height": 652
      },
      {
        "angle": "side",
        "localPath": "/cars/kiger/side.webp",
        "sourceUrl": "https://www.renault.co.in/agg/vn/unique/ONE_DACIA_PP_LARGE_DENSITY2/r_brandSite_carPicker_1.png?uri=https%3A%2F%2Fcdn.group.renault.com%2Fpackshots%2Frenault-kiger-ph2",
        "width": 600,
        "height": 400
      },
      {
        "angle": "rear",
        "localPath": "/cars/kiger/rear.webp",
        "sourceUrl": "https://cdn.group.renault.com/ren/in/new-homepage-image-/Kiger-ph2-2560x945.png.ximg.medium.webp/28eebf6495.webp",
        "width": 1024,
        "height": 378
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/kiger/lifestyle.webp",
        "sourceUrl": "https://cdn.group.renault.com/ren/in/new-homepage-image-/Kiger-ph2-2560x945.png.ximg.large.webp/28eebf6495.webp",
        "width": 1280,
        "height": 474
      }
    ]
  },
  "triber": {
    "slug": "triber",
    "oemId": "renault",
    "oemName": "Renault",
    "name": "Triber",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/triber.webp",
    "sourceUrl": "https://cdn.group.renault.com/ren/in/triber2026/triber-turbo/Triber%20Turbo%20KV%20desktop.jpg.ximg.large.webp/d9145d91fa.webp",
    "width": 1280,
    "height": 720,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/triber/front.webp",
        "sourceUrl": "https://www.renault.co.in/agg/vn/unique/ONE_DACIA_PP_XLARGE_DENSITY2/r_brandSite_carPicker_1.png?uri=https%3A%2F%2Fcdn.group.renault.com%2Fpackshots%2Frenault-triber-ph2",
        "width": 978,
        "height": 652
      },
      {
        "angle": "side",
        "localPath": "/cars/triber/side.webp",
        "sourceUrl": "https://www.renault.co.in/agg/vn/unique/ONE_DACIA_PP_LARGE_DENSITY2/r_brandSite_carPicker_1.png?uri=https%3A%2F%2Fcdn.group.renault.com%2Fpackshots%2Frenault-triber-ph2",
        "width": 600,
        "height": 400
      },
      {
        "angle": "rear",
        "localPath": "/cars/triber/rear.webp",
        "sourceUrl": "https://cdn.group.renault.com/ren/in/triber2026/triber-turbo/Triber%20Turbo%20KV%20desktop.jpg.ximg.largex2.webp/d9145d91fa.webp",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/triber/lifestyle.webp",
        "sourceUrl": "https://cdn.group.renault.com/ren/in/triber2026/triber-turbo/Triber_turbo_kv_new2.jpg.ximg.medium.webp/c32c36f866.webp",
        "width": 1024,
        "height": 1820
      }
    ]
  },
  "magnite": {
    "slug": "magnite",
    "oemId": "nissan",
    "oemName": "Nissan",
    "name": "Magnite",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/magnite.webp",
    "sourceUrl": "https://www-asia.nissan-cdn.net/content/dam/Nissan/in/vehicles/new-magnite/overview/1100594_Nissan-Magnite-Dec-MRM-Desktop-VLP-Banner-2880-x-2048.jpg",
    "width": 1280,
    "height": 910,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/magnite/front.webp",
        "sourceUrl": "https://www-asia.nissan-cdn.net/content/dam/Nissan/in/vehicles/new-magnite/overview/1100594_Nissan-Magnite-Dec-MRM-Desktop-VLP-Banner-2880-x-2048.jpg.ximg.l_full_h.smart.jpg",
        "width": 1280,
        "height": 910
      },
      {
        "angle": "side",
        "localPath": "/cars/magnite/side.webp",
        "sourceUrl": "https://www-asia.nissan-cdn.net/content/dam/Nissan/in/vehicles/new-magnite/overview/1100594_Nissan-Magnite-Dec-MRM-Desktop-VLP-Banner-2880-x-2048.jpg.ximg.l_12_h.smart.jpg",
        "width": 1280,
        "height": 910
      },
      {
        "angle": "rear",
        "localPath": "/cars/magnite/rear.webp",
        "sourceUrl": "https://www-asia.nissan-cdn.net/content/dam/Nissan/in/vehicles/new-magnite/overview/1100594_Nissan-Magnite-Dec-MRM-Desktop-VLP-Banner-2880-x-2048.jpg.ximg.l_12_m.smart.jpg",
        "width": 1200,
        "height": 854
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/magnite/lifestyle.webp",
        "sourceUrl": "https://www-asia.nissan-cdn.net/content/dam/Nissan/in/vehicles/new-magnite/overview/section/1-Nissan-MC-VLP-Desktop-2880-x-2048-21-Nov.jpg",
        "width": 1280,
        "height": 910
      }
    ]
  },
  "gravite": {
    "slug": "gravite",
    "oemId": "nissan",
    "oemName": "Nissan",
    "name": "Gravite",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/gravite.webp",
    "sourceUrl": "https://www-asia.nissan-cdn.net/content/dam/Nissan/in/vehicles/gravite/overview/100594_Nissan-Gravite-CCL-MRM-Dec.-VLP-Desktop-22560x144011.jpg",
    "width": 1280,
    "height": 720,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/gravite/front.webp",
        "sourceUrl": "https://www-asia.nissan-cdn.net/content/dam/Nissan/in/vehicles/gravite/overview/100220__Nissan-April-CNG-VLP-Desktop-2560-x-144004M.jpg",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "side",
        "localPath": "/cars/gravite/side.webp",
        "sourceUrl": "https://www-asia.nissan-cdn.net/content/dam/Nissan/in/vehicles/gravite/overview/3-VLP-Bottam-Image-2560x1440-24feb.jpg.ximg.l_12_m.smart.jpg",
        "width": 1200,
        "height": 676
      },
      {
        "angle": "rear",
        "localPath": "/cars/gravite/rear.webp",
        "sourceUrl": "https://www-asia.nissan-cdn.net/content/dam/Nissan/in/vehicles/gravite/overview/3-VLP-Bottam-Image-2560x1440-24feb.jpg.ximg.l_12_h.smart.jpg",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/gravite/lifestyle.webp",
        "sourceUrl": "https://www-asia.nissan-cdn.net/content/dam/Nissan/in/vehicles/gravite/overview/2-VLP-Bottam-Image-2560x1440-24feb.jpg.ximg.l_12_m.smart.jpg",
        "width": 1200,
        "height": 676
      }
    ]
  },
  "tekton": {
    "slug": "tekton",
    "oemId": "nissan",
    "oemName": "Nissan",
    "name": "Tekton",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/tekton.webp",
    "sourceUrl": "https://www-asia.nissan-cdn.net/cf/api/assets/f/288274551197823/2560x1440/897920acbc/nissan-tekton-dec-vlp-desktop-22560x1440-1.jpg/m/1280x0/filters:quality(75):format(webp)",
    "width": 1280,
    "height": 720,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/tekton/front.webp",
        "sourceUrl": "https://www-asia.nissan-cdn.net/cf/api/assets/f/288274551197823/2560x1440/897920acbc/nissan-tekton-dec-vlp-desktop-22560x1440-1.jpg/m/1920x0/filters:quality(75):format(webp)",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "side",
        "localPath": "/cars/tekton/side.webp",
        "sourceUrl": "https://www-asia.nissan-cdn.net/cf/api/assets/f/288274551197823/2560x1440/897920acbc/nissan-tekton-dec-vlp-desktop-22560x1440-1.jpg/m/2560x0/filters:quality(75):format(webp)",
        "width": 1280,
        "height": 720
      }
    ]
  },
  "x-trail": {
    "slug": "x-trail",
    "oemId": "nissan",
    "oemName": "Nissan",
    "name": "X-Trail",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/x-trail.webp",
    "sourceUrl": "https://www-asia.nissan-cdn.net/content/dam/Nissan/in/vehicles/x-trail/overview/Nissan-X-Trail-VLP-Desktop-2880-x-2048.KV-8Jan.jpg",
    "width": 1280,
    "height": 910,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/x-trail/front.webp",
        "sourceUrl": "https://www-asia.nissan-cdn.net/content/dam/Nissan/in/vehicles/x-trail/overview/Nissan-X-Trail-VLP-Desktop-2880-x-2048.KV-8Jan.jpg.ximg.l_full_h.smart.jpg",
        "width": 1280,
        "height": 910
      },
      {
        "angle": "side",
        "localPath": "/cars/x-trail/side.webp",
        "sourceUrl": "https://www-asia.nissan-cdn.net/content/dam/Nissan/in/vehicles/x-trail/overview/Nissan-X-Trail-VLP-Desktop-2880-x-2048.KV-8Jan.jpg.ximg.l_12_h.smart.jpg",
        "width": 1280,
        "height": 910
      },
      {
        "angle": "rear",
        "localPath": "/cars/x-trail/rear.webp",
        "sourceUrl": "https://www-asia.nissan-cdn.net/content/dam/Nissan/in/vehicles/x-trail/overview/Nissan-X-Trail-VLP-Desktop-2880-x-2048.KV-8Jan.jpg.ximg.l_12_m.smart.jpg",
        "width": 1200,
        "height": 854
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/x-trail/lifestyle.webp",
        "sourceUrl": "https://www-asia.nissan-cdn.net/content/dam/Nissan/in/vehicles/x-trail/overview/8-Nissan-X-TRAIL-VLP-Banner-2880x2048--D2.jpg",
        "width": 1280,
        "height": 910
      }
    ]
  },
  "virtus": {
    "slug": "virtus",
    "oemId": "volkswagen",
    "oemName": "Volkswagen",
    "name": "Virtus",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/virtus.webp",
    "sourceUrl": "https://assets.volkswagen.com/is/image/volkswagenag/new-virtus-hm-page-desktop?Zml0PWNyb3AsMSZmbXQ9d2VicC1hbHBoYSZxbHQ9Nzkmd2lkPTE0NDAmaGVpPTEwODAmYWxpZ249MC4wMCwwLjAwJmJmYz1vZmYmYTk2OQ==",
    "width": 1280,
    "height": 960,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/virtus/front.webp",
        "sourceUrl": "https://assets.volkswagen.com/is/image/volkswagenag/new-virtus-hm-page-desktop?Zml0PWNyb3AsMSZmbXQ9d2VicC1hbHBoYSZxbHQ9Nzkmd2lkPTE5MjAmaGVpPTEwODAmYWxpZ249MC4wMCwwLjAwJmJmYz1vZmYmNjdkZQ==",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "side",
        "localPath": "/cars/virtus/side.webp",
        "sourceUrl": "https://assets.volkswagen.com/is/image/volkswagenag/new_virtus-1920x1080?Zm10PXdlYnAtYWxwaGEmcWx0PTc5JndpZD04MDAmYmZjPW9mZiY2MTg5",
        "width": 800,
        "height": 450
      },
      {
        "angle": "rear",
        "localPath": "/cars/virtus/rear.webp",
        "sourceUrl": "https://assets.volkswagen.com/is/image/volkswagenag/the-new-virtus-standard-offering?Zm10PXdlYnAtYWxwaGEmcWx0PTc5JndpZD04MDAmYmZjPW9mZiY2MTg5",
        "width": 800,
        "height": 450
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/virtus/lifestyle.webp",
        "sourceUrl": "https://assets.volkswagen.com/is/image/volkswagenag/new-virtus-gallery-1?Zm10PXdlYnAtYWxwaGEmcWx0PTc5JndpZD01MDAmYmZjPW9mZiZhMDhl",
        "width": 500,
        "height": 282
      }
    ]
  },
  "taigun": {
    "slug": "taigun",
    "oemId": "volkswagen",
    "oemName": "Volkswagen",
    "name": "Taigun",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/taigun.webp",
    "sourceUrl": "https://assets.volkswagen.com/is/image/volkswagenag/taigun-crosses-sales-milestone-db?Zml0PWNyb3AsMSZmbXQ9d2VicC1hbHBoYSZxbHQ9Nzkmd2lkPTE0NDAmaGVpPTEwODAmYWxpZ249MC4wMCwwLjAwJmJmYz1vZmYmYTk2OQ==",
    "width": 1280,
    "height": 960,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/taigun/front.webp",
        "sourceUrl": "https://assets.volkswagen.com/is/image/volkswagenag/taigun-crosses-sales-milestone-db?Zml0PWNyb3AsMSZmbXQ9d2VicC1hbHBoYSZxbHQ9Nzkmd2lkPTE5MjAmaGVpPTEwODAmYWxpZ249MC4wMCwwLjAwJmJmYz1vZmYmNjdkZQ==",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "side",
        "localPath": "/cars/taigun/side.webp",
        "sourceUrl": "https://assets.volkswagen.com/is/image/volkswagenag/the-new-taigun-section5?Zm10PXdlYnAtYWxwaGEmcWx0PTc5JndpZD04MDAmYmZjPW9mZiY2MTg5",
        "width": 800,
        "height": 450
      },
      {
        "angle": "rear",
        "localPath": "/cars/taigun/rear.webp",
        "sourceUrl": "https://assets.volkswagen.com/is/image/volkswagenag/the-new-taigun-section6?Zm10PXdlYnAtYWxwaGEmcWx0PTc5JndpZD04MDAmYmZjPW9mZiY2MTg5",
        "width": 800,
        "height": 450
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/taigun/lifestyle.webp",
        "sourceUrl": "https://assets.volkswagen.com/is/image/volkswagenag/the-new-taigun-section7?Zm10PXdlYnAtYWxwaGEmcWx0PTc5JndpZD04MDAmYmZjPW9mZiY2MTg5",
        "width": 800,
        "height": 450
      }
    ]
  },
  "tayron": {
    "slug": "tayron",
    "oemId": "volkswagen",
    "oemName": "Volkswagen",
    "name": "Tayron",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/tayron.webp",
    "sourceUrl": "https://assets.volkswagen.com/is/image/volkswagenag/tayron-r-line-home-desktop-banner?Zml0PWNyb3AsMSZmbXQ9d2VicC1hbHBoYSZxbHQ9Nzkmd2lkPTE5MjAmaGVpPTEwODAmYWxpZ249MC4wMCwwLjAwJmJmYz1vZmYmNjdkZQ==",
    "width": 1280,
    "height": 720,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/tayron/front.webp",
        "sourceUrl": "https://assets.volkswagen.com/is/image/volkswagenag/new-home-page-desktop-banner?Zml0PWNyb3AsMSZmbXQ9d2VicC1hbHBoYSZxbHQ9Nzkmd2lkPTE5MjAmaGVpPTEwODAmYWxpZ249MC4wMCwwLjAwJmJmYz1vZmYmNjdkZQ==",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "side",
        "localPath": "/cars/tayron/side.webp",
        "sourceUrl": "https://assets.volkswagen.com/is/image/volkswagenag/new-section-image-Life?Zm10PXdlYnAtYWxwaGEmcWx0PTc5JndpZD04MDAmYmZjPW9mZiY2MTg5",
        "width": 800,
        "height": 450
      }
    ]
  },
  "tiguan-r-line": {
    "slug": "tiguan-r-line",
    "oemId": "volkswagen",
    "oemName": "Volkswagen",
    "name": "Tiguan R-Line",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/tiguan-r-line.webp",
    "sourceUrl": "https://assets.volkswagen.com/is/image/volkswagenag/tiguan-r-line-accessories-og-image?Zml0PWNyb3AlMkMxJndpZD0xMjAwJmhlaT02MDAmZm10PWpwZWcmcWx0PTc5JmJmYz1vZmYmNzY1Nw==",
    "width": 1200,
    "height": 600,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/tiguan-r-line/front.webp",
        "sourceUrl": "https://assets.volkswagen.com/is/image/volkswagenag/tiguan-r_acc-hero-banner-1920x1080?Zml0PWNyb3AsMSZmbXQ9cG5nLWFscGhhJndpZD0xNjAwJmhlaT05MDAmYmZjPW9mZiY5YWYy",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "side",
        "localPath": "/cars/tiguan-r-line/side.webp",
        "sourceUrl": "https://assets.volkswagen.com/is/image/volkswagenag/tiguan-r-line-accessories-og-image?Zml0PWNyb3AlMkMxJndpZD0xMjAwJmhlaT02MDAmZm10PWpwZWcmcWx0PTc5JmJmYz1vZmYmNzY1Nw==\\",
        "width": 1200,
        "height": 600
      },
      {
        "angle": "rear",
        "localPath": "/cars/tiguan-r-line/rear.webp",
        "sourceUrl": "https://assets.volkswagen.com/is/image/volkswagenag/tiguan-r_acc-hero-banner-1920x1080?Zml0PWNyb3AsMSZmbXQ9d2VicC1hbHBoYSZxbHQ9Nzkmd2lkPTUwMCZoZWk9Mzc1JmFsaWduPTAuMDAsMC4wMCZiZmM9b2ZmJjQ0NGQ=",
        "width": 500,
        "height": 376
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/tiguan-r-line/lifestyle.webp",
        "sourceUrl": "https://assets.volkswagen.com/is/image/volkswagenag/tiguan-r_acc-hero-banner-1920x1080?Zml0PWNyb3AsMSZmbXQ9d2VicC1hbHBoYSZxbHQ9Nzkmd2lkPTY4MCZoZWk9NTEwJmFsaWduPTAuMDAsMC4wMCZiZmM9b2ZmJmJjODk=",
        "width": 680,
        "height": 510
      }
    ]
  },
  "golf-gti": {
    "slug": "golf-gti",
    "oemId": "volkswagen",
    "oemName": "Volkswagen",
    "name": "Golf GTI",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/golf-gti.webp",
    "sourceUrl": "https://assets.volkswagen.com/is/image/volkswagenag/golf-gti-model-volkswagen041025?Zml0PWNyb3AsMSZmbXQ9d2VicC1hbHBoYSZxbHQ9Nzkmd2lkPTE0NDAmaGVpPTEwODAmYWxpZ249MC4wMCwwLjAwJmJmYz1vZmYmYTk2OQ==",
    "width": 1280,
    "height": 960,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/golf-gti/front.webp",
        "sourceUrl": "https://assets.volkswagen.com/is/image/volkswagenag/golf-gti-model-volkswagen041025?Zml0PWNyb3AsMSZmbXQ9d2VicC1hbHBoYSZxbHQ9Nzkmd2lkPTE5MjAmaGVpPTEwODAmYWxpZ249MC4wMCwwLjAwJmJmYz1vZmYmNjdkZQ==",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "side",
        "localPath": "/cars/golf-gti/side.webp",
        "sourceUrl": "https://assets.volkswagen.com/is/image/volkswagenag/golf-gti-campaign?Zm10PXdlYnAmcWx0PTc5JndpZD0xOTIwJmJmYz1vZmYmZDY2Mg==",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "rear",
        "localPath": "/cars/golf-gti/rear.webp",
        "sourceUrl": "https://assets.volkswagen.com/is/image/volkswagenag/golf-gti-safety-section-image?Zml0PWNyb3AsMSZmbXQ9d2VicC1hbHBoYSZxbHQ9Nzkmd2lkPTEwODAmaGVpPTEwODAmYWxpZ249MC4wMCwwLjAwJmJmYz1vZmYmNmIyMQ==",
        "width": 1080,
        "height": 1080
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/golf-gti/lifestyle.webp",
        "sourceUrl": "https://assets.volkswagen.com/is/image/volkswagenag/golf-gti-safety-section-image?Zml0PWNyb3AsMSZmbXQ9d2VicC1hbHBoYSZxbHQ9Nzkmd2lkPTE5MjAmaGVpPTEwODAmYWxpZ249MC4wMCwwLjAwJmJmYz1vZmYmNjdkZQ==",
        "width": 1280,
        "height": 720
      }
    ]
  },
  "vf6": {
    "slug": "vf6",
    "oemId": "vinfast",
    "oemName": "VinFast",
    "name": "VF6",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official VinFast India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "vf-mpv-7": {
    "slug": "vf-mpv-7",
    "oemId": "vinfast",
    "oemName": "VinFast",
    "name": "VF MPV 7",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official VinFast India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "vf7": {
    "slug": "vf7",
    "oemId": "vinfast",
    "oemName": "VinFast",
    "name": "VF7",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official VinFast India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "limo-green": {
    "slug": "limo-green",
    "oemId": "vinfast",
    "oemName": "VinFast",
    "name": "Limo Green",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official VinFast India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "c3-x": {
    "slug": "c3-x",
    "oemId": "citroen",
    "oemName": "Citroën",
    "name": "C3 X",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/c3-x.webp",
    "sourceUrl": "https://www.citroen.in/content/dam/citroen/india/models/banner/december/update/C3X.png?imwidth=1920",
    "width": 1280,
    "height": 512,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/c3-x/front.webp",
        "sourceUrl": "https://www.citroen.in/content/dam/citroen/master/b2c/models/c3-2026/ice/9-Reasontochoose1.webp?imwidth=1920",
        "width": 960,
        "height": 960
      },
      {
        "angle": "side",
        "localPath": "/cars/c3-x/side.webp",
        "sourceUrl": "https://www.citroen.in/content/dam/citroen/master/b2c/models/c3-2026/ice/10-Reasontochoose2.webp?imwidth=1920",
        "width": 959,
        "height": 960
      },
      {
        "angle": "rear",
        "localPath": "/cars/c3-x/rear.webp",
        "sourceUrl": "https://www.citroen.in/content/dam/citroen/master/b2c/models/c3-2026/ice/11-Reasontochoose3.webp?imwidth=1920",
        "width": 960,
        "height": 960
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/c3-x/lifestyle.webp",
        "sourceUrl": "https://www.citroen.in/content/dam/citroen/master/b2c/models/c3-2026/c3-dimensions-desktop.webp?imwidth=1920",
        "width": 1280,
        "height": 512
      }
    ]
  },
  "basalt-x": {
    "slug": "basalt-x",
    "oemId": "citroen",
    "oemName": "Citroën",
    "name": "Basalt X",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/basalt-x.webp",
    "sourceUrl": "https://www.citroen.in/content/dam/citroen/india/models/basalt/Basalt_features.jpg?imwidth=1920",
    "width": 1280,
    "height": 374,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/basalt-x/front.webp",
        "sourceUrl": "https://www.citroen.in/content/dam/citroen/india/models/banner/december/update/Basalt_02.png?imwidth=1920",
        "width": 1280,
        "height": 512
      },
      {
        "angle": "side",
        "localPath": "/cars/basalt-x/side.webp",
        "sourceUrl": "https://www.citroen.in/content/dam/citroen/india/models/basalt-comfort/Basalt-comfot-banner-D.png?imwidth=1920",
        "width": 1280,
        "height": 512
      },
      {
        "angle": "rear",
        "localPath": "/cars/basalt-x/rear.webp",
        "sourceUrl": "https://www.citroen.in/content/dam/citroen/india/models/basalt/highlights/SUV_COUPÉ_SILHOUETTE.webp?imwidth=1920",
        "width": 750,
        "height": 642
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/basalt-x/lifestyle.webp",
        "sourceUrl": "https://www.citroen.in/content/dam/citroen/india/models/basalt/highlights/CARA_Intelligent_Co_Passenger.webp?imwidth=1920",
        "width": 750,
        "height": 642
      }
    ]
  },
  "aircross-x": {
    "slug": "aircross-x",
    "oemId": "citroen",
    "oemName": "Citroën",
    "name": "Aircross X",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/aircross-x.webp",
    "sourceUrl": "https://www.citroen.in/content/dam/citroen/india/models/banner/december/update/Aircross.png?imwidth=1920",
    "width": 1280,
    "height": 512,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/aircross-x/front.webp",
        "sourceUrl": "https://www.citroen.in/content/dam/citroen/india/models/2026/aircross-x/banner-images/Aircross_Comfort_Desktop_New_V1.png?imwidth=1920",
        "width": 1280,
        "height": 512
      },
      {
        "angle": "side",
        "localPath": "/cars/aircross-x/side.webp",
        "sourceUrl": "https://www.citroen.in/content/dam/citroen/india/models/2026/aircross-x/Aircross_02.png?imwidth=1920",
        "width": 750,
        "height": 642
      },
      {
        "angle": "rear",
        "localPath": "/cars/aircross-x/rear.webp",
        "sourceUrl": "https://www.citroen.in/content/dam/citroen/india/models/aircross-models-page/highlights/comfort.webp?imwidth=1920",
        "width": 750,
        "height": 642
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/aircross-x/lifestyle.webp",
        "sourceUrl": "https://www.citroen.in/content/dam/citroen/india/models/aircross-models-page/highlights/6_Airbags.webp?imwidth=1920",
        "width": 750,
        "height": 642
      }
    ]
  },
  "ec3-x": {
    "slug": "ec3-x",
    "oemId": "citroen",
    "oemName": "Citroën",
    "name": "eC3 X",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/ec3-x.webp",
    "sourceUrl": "https://www.citroen.in/content/dam/citroen/india/models/banner/november/EC3X_Desktop.jpg?imwidth=1920",
    "width": 1280,
    "height": 512,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/ec3-x/front.webp",
        "sourceUrl": "https://www.citroen.in/content/dam/citroen/india/models/2026/e-c3x/modelcar/EC3_Model.png?imwidth=1920",
        "width": 1280,
        "height": 720
      }
    ]
  },
  "c5-aircross": {
    "slug": "c5-aircross",
    "oemId": "citroen",
    "oemName": "Citroën",
    "name": "C5 Aircross",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/c5-aircross.webp",
    "sourceUrl": "https://www.citroen.in/content/dam/citroen/india/models/c5/banner/C5_Aircross_Desktop.jpg?imwidth=1920",
    "width": 1280,
    "height": 512,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/c5-aircross/front.webp",
        "sourceUrl": "https://www.citroen.in/content/dam/citroen/india/models/c5/highlights/Tech.webp?imwidth=1920",
        "width": 750,
        "height": 642
      },
      {
        "angle": "side",
        "localPath": "/cars/c5-aircross/side.webp",
        "sourceUrl": "https://www.citroen.in/content/dam/citroen/india/models/c5/highlights/Safety.webp?imwidth=1920",
        "width": 750,
        "height": 642
      },
      {
        "angle": "rear",
        "localPath": "/cars/c5-aircross/rear.webp",
        "sourceUrl": "https://www.citroen.in/content/dam/citroen/india/models/c5/highlights/Comfort.webp?imwidth=1920",
        "width": 750,
        "height": 642
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/c5-aircross/lifestyle.webp",
        "sourceUrl": "https://www.citroen.in/content/dam/citroen/india/models/c5/highlights/Design.webp?imwidth=1920",
        "width": 750,
        "height": 642
      }
    ]
  },
  "compass": {
    "slug": "compass",
    "oemId": "jeep",
    "oemName": "Jeep",
    "name": "Compass",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/compass.webp",
    "sourceUrl": "https://www.jeep-india.com/content/dam/cross-regional/apac/jeep/en_in/homepage-banner/Compass-Trail-Ed-Dsk.jpg.img.2880.jpg",
    "width": 1280,
    "height": 546,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/compass/front.webp",
        "sourceUrl": "https://www.jeep-india.com/content/dam/cross-regional/apac/jeep/en_in/homepage-banner/compass-sport-at-banner-dsktp.jpg.img.1440.jpg",
        "width": 1280,
        "height": 546
      },
      {
        "angle": "side",
        "localPath": "/cars/compass/side.webp",
        "sourceUrl": "https://www.jeep-india.com/content/dam/cross-regional/apac/jeep/en_in/homepage-banner/compass-sport-at-banner-dsktp.jpg.img.2880.jpg",
        "width": 1280,
        "height": 546
      },
      {
        "angle": "rear",
        "localPath": "/cars/compass/rear.webp",
        "sourceUrl": "https://www.jeep-india.com/content/dam/cross-regional/apac/jeep/en_in/homepage-banner/1550x661-Jeep-compass-tactical.jpg.img.1440.jpg",
        "width": 1280,
        "height": 546
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/compass/lifestyle.webp",
        "sourceUrl": "https://www.jeep-india.com/content/dam/cross-regional/apac/jeep/en_in/homepage-banner/1550x661-Jeep-compass-tactical.jpg.img.2880.jpg",
        "width": 1280,
        "height": 546
      }
    ]
  },
  "meridian": {
    "slug": "meridian",
    "oemId": "jeep",
    "oemName": "Jeep",
    "name": "Meridian",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/meridian.webp",
    "sourceUrl": "https://www.jeep-india.com/content/dam/cross-regional/apac/jeep/en_in/meridian/Thumbnail_Overland_White.jpg.img.600.jpg",
    "width": 600,
    "height": 300,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/meridian/front.webp",
        "sourceUrl": "https://www.jeep-india.com/content/dam/cross-regional/apac/jeep/en_in/homepage-banner/1550x661-Jeep-meridian-tactical.jpg.img.1440.jpg",
        "width": 1280,
        "height": 546
      },
      {
        "angle": "side",
        "localPath": "/cars/meridian/side.webp",
        "sourceUrl": "https://www.jeep-india.com/content/dam/cross-regional/apac/jeep/en_in/homepage-banner/1550x661-Jeep-meridian-tactical.jpg.img.2880.jpg",
        "width": 1280,
        "height": 546
      }
    ]
  },
  "grand-cherokee": {
    "slug": "grand-cherokee",
    "oemId": "jeep",
    "oemName": "Jeep",
    "name": "Grand Cherokee",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/grand-cherokee.webp",
    "sourceUrl": "https://www.jeep-india.com/content/dam/cross-regional/apac/jeep/en_in/new-grand-cherokee/product-page-img/product-img-color/w-color-1440x600px.png.img.2880.png",
    "width": 1280,
    "height": 534,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/grand-cherokee/front.webp",
        "sourceUrl": "https://www.jeep-india.com/content/dam/cross-regional/apac/jeep/en_in/vehicle-lineup/thumbnail-gc-12may23.jpg.img.600.jpg",
        "width": 600,
        "height": 300
      }
    ]
  },
  "wrangler": {
    "slug": "wrangler",
    "oemId": "jeep",
    "oemName": "Jeep",
    "name": "Wrangler",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/wrangler.webp",
    "sourceUrl": "https://www.jeep-india.com/content/dam/cross-regional/apac/jeep/en_in/homepage-banner/mojito-desktop-13-10-26.jpg.img.1440.jpg",
    "width": 1280,
    "height": 546,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/wrangler/front.webp",
        "sourceUrl": "https://www.jeep-india.com/content/dam/cross-regional/apac/jeep/en_in/homepage-banner/mojito-desktop-13-10-26.jpg.img.2880.jpg",
        "width": 1280,
        "height": 546
      },
      {
        "angle": "side",
        "localPath": "/cars/wrangler/side.webp",
        "sourceUrl": "https://www.jeep-india.com/content/dam/cross-regional/apac/jeep/en_in/homepage-banner/mojito-mob-13-10-26.jpg.img.1000.jpg",
        "width": 1000,
        "height": 740
      },
      {
        "angle": "rear",
        "localPath": "/cars/wrangler/rear.webp",
        "sourceUrl": "https://www.jeep-india.com/content/dam/cross-regional/apac/jeep/en_in/homepage-banner/mojito-mob-13-10-26.jpg.img.2000.jpg",
        "width": 1280,
        "height": 946
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/wrangler/lifestyle.webp",
        "sourceUrl": "https://www.jeep-india.com/content/dam/cross-regional/apac/jeep/en_in/homepage-banner/mojito-mob-13-10-26.jpg.img.1400.jpg",
        "width": 1280,
        "height": 946
      }
    ]
  },
  "atto-3": {
    "slug": "atto-3",
    "oemId": "byd",
    "oemName": "BYD",
    "name": "Atto 3",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/atto-3.webp",
    "sourceUrl": "https://byd-assets.s3.us-east-2.amazonaws.com/production/uploads/image-upload-1720501928060.jpg",
    "width": 1280,
    "height": 534,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/atto-3/front.webp",
        "sourceUrl": "https://byd-assets.s3.us-east-2.amazonaws.com/production/uploads/image-upload-1720501946454.jpg",
        "width": 1280,
        "height": 534
      },
      {
        "angle": "side",
        "localPath": "/cars/atto-3/side.webp",
        "sourceUrl": "https://byd-assets.s3.us-east-2.amazonaws.com/production/uploads/image-upload-1720501967682.jpg",
        "width": 1280,
        "height": 534
      },
      {
        "angle": "rear",
        "localPath": "/cars/atto-3/rear.webp",
        "sourceUrl": "https://byd-assets.s3.us-east-2.amazonaws.com/production/uploads/image-upload-1773298324744.webp",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/atto-3/lifestyle.webp",
        "sourceUrl": "https://byd-assets.s3.us-east-2.amazonaws.com/production/uploads/image-upload-1773298341393.webp",
        "width": 1280,
        "height": 720
      }
    ]
  },
  "emax-7": {
    "slug": "emax-7",
    "oemId": "byd",
    "oemName": "BYD",
    "name": "eMAX 7",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/emax-7.webp",
    "sourceUrl": "https://byd-assets.s3.us-east-2.amazonaws.com/production/uploads/image-upload-1727931787746.webp",
    "width": 1280,
    "height": 720,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/emax-7/front.webp",
        "sourceUrl": "https://byd-assets.s3.us-east-2.amazonaws.com/production/uploads/image-upload-1727931927993.jpg",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "side",
        "localPath": "/cars/emax-7/side.webp",
        "sourceUrl": "https://byd-assets.s3.us-east-2.amazonaws.com/production/uploads/image-upload-1727415562871.jpg",
        "width": 600,
        "height": 400
      },
      {
        "angle": "rear",
        "localPath": "/cars/emax-7/rear.webp",
        "sourceUrl": "https://byd-assets.s3.us-east-2.amazonaws.com/production/uploads/image-upload-1727415596381.webp",
        "width": 1280,
        "height": 854
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/emax-7/lifestyle.webp",
        "sourceUrl": "https://byd-assets.s3.us-east-2.amazonaws.com/production/uploads/image-upload-1727932010171.webp",
        "width": 600,
        "height": 400
      }
    ]
  },
  "seal": {
    "slug": "seal",
    "oemId": "byd",
    "oemName": "BYD",
    "name": "Seal",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/seal.webp",
    "sourceUrl": "https://byd-assets.s3.us-east-2.amazonaws.com/production/uploads/image-upload-1719474583782.webp",
    "width": 1253,
    "height": 366,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/seal/front.webp",
        "sourceUrl": "https://byd-assets.s3.us-east-2.amazonaws.com/production/uploads/image-upload-1741685631524.jpg",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "side",
        "localPath": "/cars/seal/side.webp",
        "sourceUrl": "https://byd-assets.s3.us-east-2.amazonaws.com/production/uploads/image-upload-1741685814315.jpg",
        "width": 600,
        "height": 400
      },
      {
        "angle": "rear",
        "localPath": "/cars/seal/rear.webp",
        "sourceUrl": "https://byd-assets.s3.us-east-2.amazonaws.com/production/uploads/image-upload-1741685838792.jpg",
        "width": 600,
        "height": 400
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/seal/lifestyle.webp",
        "sourceUrl": "https://byd-assets.s3.us-east-2.amazonaws.com/production/uploads/image-upload-1741685858446.jpg",
        "width": 600,
        "height": 400
      }
    ]
  },
  "sealion-7": {
    "slug": "sealion-7",
    "oemId": "byd",
    "oemName": "BYD",
    "name": "Sealion 7",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/sealion-7.webp",
    "sourceUrl": "https://byd-assets.s3.us-east-2.amazonaws.com/production/uploads/image-upload-1787211142031.webp",
    "width": 1280,
    "height": 720,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/sealion-7/front.webp",
        "sourceUrl": "https://byd-assets.s3.us-east-2.amazonaws.com/production/uploads/image-upload-1791879004552.jpeg",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "side",
        "localPath": "/cars/sealion-7/side.webp",
        "sourceUrl": "https://byd-assets.s3.us-east-2.amazonaws.com/production/uploads/image-upload-1787211177425.webp",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "rear",
        "localPath": "/cars/sealion-7/rear.webp",
        "sourceUrl": "https://byd-assets.s3.us-east-2.amazonaws.com/production/uploads/image-upload-1782126291626.webp",
        "width": 1280,
        "height": 720
      },
      {
        "angle": "lifestyle",
        "localPath": "/cars/sealion-7/lifestyle.webp",
        "sourceUrl": "https://byd-assets.s3.us-east-2.amazonaws.com/production/uploads/image-upload-1737017723069.jpg",
        "width": 1280,
        "height": 854
      }
    ]
  },
  "2-series-gran-coupe": {
    "slug": "2-series-gran-coupe",
    "oemId": "bmw",
    "oemName": "BMW",
    "name": "2 Series Gran Coupe",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/2-series-gran-coupe.webp",
    "sourceUrl": "https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331S%25NrnF94fX5jHS9WZFSrS6SkpKMPVYVxWWhbNm6piPo90yYAbbHi4TmoF9%25wc3y7miftxdTC1w178zBQhtECUkebX7slGAM96CrXpFhrGlZQ6Kov0XRaYWlBOQ5nmPX7RagOybQgsnvIT9avCO2B3in22IjedwOCYBDMztIsQeqhk7B%25eMLoAC9L2hJHFlisLou%25KXwn1HSfWQt4W%25V1Pa7c2fNEbnCHa10s9O5duE4riIgUiscZwBvG%25rxRte2vCZ857MjTkRUgChDS25GvloTe4gp2XH3ccv6jQ%25db22YDafzHcjmqn1q5FDyLOELgqqTJIsJRpL3uBru5PJdSeZSUCuzVMRVKKSkNh5NbRVA0og0VlNF4Hv4jB0Kc%252cFG4WxfjxKncP81D9QlxbUEqiPV89GsLwb6UiprJgXFGw6k62Gd0%25b4LhT0KEcw2FD4fX7IvyL3helnIBmGy2oeCz989R7hekuM3D%25FqDVAfS5cVLNHCEvhJPg65eagVzTAABNAigYx8tUDtIlpR7sYEx%25anCpLXjNYPoxiEAGZI63VQedpRgvrxl5jAvmZ7dgMujNRUQ8J2jD5lk1tcDVXOyzoVBDFsWGiRpEiytn6bMLWGmncQmSMJg1ifGzqIbVB",
    "width": 1128,
    "height": 922,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/2-series-gran-coupe/front.webp",
        "sourceUrl": "https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331S%25NrnF94fX5jHS9WZFSrS6SkpKMPVYVxWWhbNm6piPo90yYAbbHi4TmoF9%25wc3y7miftxdTC1w178zBQhtECUkebX7slGAM96CrXpFhrGlZQ6Kov0XRaYWlBOQ5nmPX7RagOybQgsnvIT9avCO2B3in22IjedwOCYBDMztIsQeqhk7B%25eMLoAC9L2hJHFlisLou%25KXwn1HSfWQt4W%25V1Pa7c2fNEbnCHa10s9O5duE4riIgUiscZwBvG%25rxRte2vCZ857MjTkRUgChDS25GvloTe4gp2XH3ccv6jQ%25db22YDafzHcjmqn1q5FDyLOELgqqTJIsJRpL3uBru5PJdSeZSUCuzVMRVKKSkNh5NbRVA0og0VlNF4Hv4jB0Kc%252cFG4WxfjxKncP81D9QlxbUEqiPV89GsLwb6UiprJgXFGw6k62Gd0%25b4LhT0KEcw2FD4fXmNbRUQlPw7CcVxEalWpzuzHKQl6gXUrO0xq2YIv%25L2RjnWt6vhJPg65eOynqTMq07Z%25fc1QcyUswxbZP%25F6Y8snGXMZSk%250PqEiyrvep32sw7C9%25UtXqCRix27dIXMw1pfOlXQtUDWcHQeGm5jkeTQLd19mRVlQeqKrPpw56swT7OY9hJPpyOxayVUl8tw1pkLB9WS%2595GamKVZC3Aw",
        "width": 769,
        "height": 362
      }
    ]
  },
  "x1-lwb": {
    "slug": "x1-lwb",
    "oemId": "bmw",
    "oemName": "BMW",
    "name": "X1 LWB",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/x1-lwb.webp",
    "sourceUrl": "https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331S%25NrnF94fX5jHS9WZFSrCWcFtTjO3GgiTQdjcjTq3azDx4A0dnkq8cFqzOALUtc%25kIFJG7TWABKupkBQFeWS6AyDKMPVYFx9WhbNmKQMPo90yWaJbHi4TPtA9%25wc36XHiftxdYACw178zmZ8tECUkyRe7slGATwkCrXpFOVflZQ6KIv6XRaYWB2tQ5nmPeBTagOybLKsnvIT9IlSO2B3iBXIIjedweCNBDMztMs5eqhk7hDfMLoACoqphJHFlHcvou%25KXVG8HSfWQNTE%25V1Pa0SefNwEUnVI19mpzajeqKAY3zk2RjnWR6XurxlpKAuhFqIbVBIHS9oXEHe%25P6waKM4QgXATQHJDSSk%25S8QvsrGZIGzYrZptvwsbT365emO%25v4Ws8wSRCzgqHyAL5lQa7sYXOSa2CpLQFjVClZyrMnOIXYuiGEIHmdjJWHkIVt0R8l5w8jG3gcFe0R23Ey2oFMQi89RJBzcHk",
    "width": 1128,
    "height": 922,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/x1-lwb/front.webp",
        "sourceUrl": "https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331S%25NrnF94fX5jHS9WZFSrCWcFtTjO3GgiTQdjcjTq3azDx4A0dnkq8cFqzOALUtc%25kIFJG7TWABKupkBQFeWS6AyDKMPVYFx9WhbNmKQMPo90yWaJbHi4TPtA9%25wc36XHiftxdYACw178zmZ8tECUkyRe7slGATwkCrXpFOVflZQ6KIv6XRaYWB2tQ5nmPeBTagOybLKsnvIT9IlSO2B3iBXIIjedweCNBDMztMs5eqhk7hDfMLoACoqphJHFlHcvou%25KXVG8HSfWQNTE%25V1Pa0SefNwEUnVI19m2%25clZyY4Up6EHswTH0bghJPNyYgQmZ7dfsBnvzabenlO30GgaKM4QgXAdj3BDFBfpCb9EiyEjZ9iscC4bVgvrt3RmFCoubf4Bw8j7aA5qntUp6xbZGmB6l8snpLXe8Ui59dYmyGZI0EPyAR2XOuADyeLix2lHYyABN745UXgtUDpdvxKM45jdsTjHZYrGUi5uekx0obxXRT2NHC6qSU",
        "width": 769,
        "height": 362
      }
    ]
  },
  "ix1-lwb": {
    "slug": "ix1-lwb",
    "oemId": "bmw",
    "oemName": "BMW",
    "name": "iX1 LWB",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/ix1-lwb.webp",
    "sourceUrl": "https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331S%25NrnF94fX5jHS9WZFSrCWcFtTjO3GgiTQdjcjTq3azDx4A0dnkq8cFqzOALUxKIkIFJG7xfABKupC8hFeWS6ldbKMPVYX%25EWhbNmQ4pPo90yWAhbHi4TPHB9%25wc3bkSiftxd9OKw178ziYltECUkwQS7slGAtMECrXpF7hclZQ6KCniXRaYWzREQ5nmPkMRagOybAwBnvIT9FqTO2B3iKLEIjedwWnZBDMzt%25Ggeqhk7fSkMLoAC1VOhJHFlE1Wou%25KXs86HSfWQrvE%25V1Pa8lqfNEbnEhp10s9OsoEE4riIrMYscZwBZqSrxRteRLAZ857M5ZkRUgChg8D5GvlovUKgp2XH2d4v6jQ%25mFk2YDafyiLjmqn1TYRDyLOEMAwqTMJFsyZLB9WCE85GaXbtClxN8snLPWoSk%25WaXYvQGZIyRZjmB2fJj5DOPMEagd14fXw1j6UmmlDmA1cuSKVZKCb1gWhcMuIwtP059rDcdnuAMmNHC4GjiXp0%251EoubfrmExHWp1Q8yH%25ViSgsrZfbYeKJZj9786njlZyh3NA%250MA8Kt4zQ53NxtJix2Qg1eABN6RCzjl",
    "width": 1128,
    "height": 922,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/ix1-lwb/front.webp",
        "sourceUrl": "https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331S%25NrnF94fX5jHS9WZFSrCWcFtTjO3GgiTQdjcjTq3azDx4A0dnkq8cFqzOALUxKIkIFJG7xfABKupC8hFeWS6ldbKMPVYX%25EWhbNmQ4pPo90yWAhbHi4TPHB9%25wc3bkSiftxd9OKw178ziYltECUkwQS7slGAtMECrXpF7hclZQ6KCniXRaYWzREQ5nmPkMRagOybAwBnvIT9FqTO2B3iKLEIjedwWnZBDMzt%25Ggeqhk7fSkMLoAC1VOhJHFlE1Wou%25KXs86HSfWQrvE%25V1Pa8lqfNEbnEhp10s9OsoEE4riIrMYscZwBZqSrxRteRLAZ857M5ZkRUgChg8D5GvlovUKgp2XH2d4v6jQ%25mFk2YDafyiLjmqn1TYRDyLOEMAwqTMJFsyZLB9xDz%25VibdFWPJjuMwR3Tav6OTib419Vo7quRscCEI5s%25rt3K4Eagd14fX78tRUQRqWHIBJeiJ8VW7uzHdIy4cShtN9QH2YIqdRMA8oEX0GshFWPkIVK9RP%25AusWpf5AFe0B7b9iKVZ3JOiXNxfrYXUi5pekx%25jbiXRTod0Ff4hFUW7ckagd087uw8javEMFe0Y5lk32IkfNwxTjHPGmF",
        "width": 769,
        "height": 362
      }
    ]
  },
  "3-series-lwb": {
    "slug": "3-series-lwb",
    "oemId": "bmw",
    "oemName": "BMW",
    "name": "3 Series LWB",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/3-series-lwb.webp",
    "sourceUrl": "https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331S%25NrnF94fX5jHS9WZFSrS6SkpKMPVYVyOWhbNm63MPo90yYhAbHi4TmtY9%25wc3OleiftxdIysw178zBPltECUkwaX7slGAt9jCrXpF7islZQ6KCZfXRaYWlRwQ5nmPXiUagOybQVunvIT9aqeO2B3inhUIjedwONLBDMztIr5eqhk7bfDMLoAC9L2hJHFlisjou%25KXwrJHSfWQt4R%25V1Pa7oQfNEbnR2V10s9O58oE4riIgUzscZwBvAmrxRte2FKZ857Mj2lRUgChDS25Gvloqjegp2XHLdXv6jQ%25dhx2YDafzojjmqn1kUUDyLOELgKqTJIsJvLL3uBru56JdSeZSgbuzVMRVGmSkNh5NZXVA0og095NF4Hv4NX0Kc%252cxG4WxfjxKncP81D9QSxbUEqiaX89GsL5CZUi5pXJ9SGZIaoLkNF1%25OMoHzykJEgua0YCja1%25P4fFSr9VSxbZcDpxN8sn5L10tq3D%25eqxWAbbH8blqd6YQmSQusT5agd56reMnTNIu8dtE6l5by2o3FxB%25KTjqLv6ODubLz2aKqfvoTjmBY0JuSDOPRQpSxIhkWExHS9gwyljT5lkQM37fNwyzMpBzcf0qRlZyWVo7xH",
    "width": 1128,
    "height": 922,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/3-series-lwb/front.webp",
        "sourceUrl": "https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331S%25NrnF94fX5jHS9WZFSrS6SkpKMPVYVyOWhbNm63MPo90yYhAbHi4TmtY9%25wc3OleiftxdIysw178zBPltECUkwaX7slGAt9jCrXpF7islZQ6KCZfXRaYWlRwQ5nmPXiUagOybQVunvIT9aqeO2B3inhUIjedwONLBDMztIr5eqhk7bfDMLoAC9L2hJHFlisjou%25KXwrJHSfWQt4R%25V1Pa7oQfNEbnR2V10s9O58oE4riIgUzscZwBvAmrxRte2FKZ857Mj2lRUgChDS25Gvloqjegp2XHLdXv6jQ%25dhx2YDafzojjmqn1kUUDyLOELgKqTJIsJvLL3uBru56JdSeZSgbuzVMRVGmSkNh5NZXVA0og095NF4Hv4NX0Kc%252cxG4WxfjxKncP81D9QSxbUEqiaX89GsL5CZUi5pXJ9SGZIz87jmBOtXanpx65efgiD4WsiBO3qImvhU6VJdoLrNJjuMwQ3L10tq3D%25hkMVAfVUa2rZpRBpIbgt672tr93dYgMyIf2cPrUtV5lkvL%25TFJgXanCrmQIVnjl6JaKCkgXRTZhOIBQmSwpsB%25yzDuP%25ABNKRCzjxOB%25VivtTXD3gXAahdC10tTkh6ekxmOYQXRTPNHCwcrCDyezix2nFbX",
        "width": 769,
        "height": 362
      }
    ]
  },
  "x3": {
    "slug": "x3",
    "oemId": "bmw",
    "oemName": "BMW",
    "name": "X3",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/x3.webp",
    "sourceUrl": "https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331S%25NrnF94fX5jHS9WZFSrCWcFtTjO3GgiTQdjcjs63azDxDycdnkq8c4FzOALUxy%25kIFJG8OTABKupUP8FeWS6GbtKMPVYXwnWhbNmQkiPo90yaAcbHi4TnH09%25wc3OPJiftxdI6iw178ziQltECUkw387slGAt9jCrXpF7islZQ6KCZ0XRaYWl9LQ5nmPXiUagOybQsnnvIT9afCO2B3in1vIjedwOufBDMztIHBeqhk7BDDMLoACeRMhJHFliJjou%25KXwrJHSfWQtOE%25V1Pa7cUfNEbnCHq10s9O5jNE4riIgUiscZwBvG%25rxRte2FGZ857Mj2lRUgChD3A5GvloqVdgp2XH3Mcv6jQ%25dxx2YDafz9jjmqn1k%25wDyLOELgKqTJIsJvLL3uBru56JdSeZSgbuzVMRVGlSkNh5NWWVA0og095NF4Hv4NX0Kc%252cDe4WxfjxKpcP81D9QlxbUEqiPV89GsLwb6UiprJt9BGw6ZuvpVptvYaSwN65eO%25uF4Ws1Bo%25fA3FSr7IyHyXqOs19xEWNRw0NUi58LYU4GZIvuscCJzL1hJUbKiifGiQJkmynTNn%25COdO2kvmRhoId4eVGkCrmQvi3D%25zWUM1PdqJujmBLViuADOPJEFw9qTMycSVNLB9gnYNUeHFbrUfNw273QqdvQFnozlE473AoYMA8EcJgQ53b0%25lUf",
    "width": 1128,
    "height": 922,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/x3/front.webp",
        "sourceUrl": "https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331S%25NrnF94fX5jHS9WZFSrCWcFtTjO3GgiTQdjcjs63azDxDycdnkq8c4FzOALUxy%25kIFJG8OTABKupUP8FeWS6GbtKMPVYXwnWhbNmQkiPo90yaAcbHi4TnH09%25wc3OPJiftxdI6iw178ziQltECUkw387slGAt9jCrXpF7islZQ6KCZ0XRaYWl9LQ5nmPXiUagOybQsnnvIT9afCO2B3in1vIjedwOufBDMztIHBeqhk7BDDMLoACeRMhJHFliJjou%25KXwrJHSfWQtOE%25V1Pa7cUfNEbnCHq10s9O5jNE4riIgUiscZwBvG%25rxRte2FGZ857Mj2lRUgChD3A5GvloqVdgp2XH3Mcv6jQ%25dxx2YDafz9jjmqn1k%25wDyLOELgKqTJIsJvLL3uBru56JdSeZSgbuzVMRVGlSkNh5NWWVA0og095NF4Hv4NX0Kc%252cDe4WxfjxKpcP81D9QlxbUEqiPV89GsLwb6UiprJt9BGw6ZuvpVptvYaSwN65eAGlqTMBCaOIYUmvhK7xnxbZtMBzJeTjHpm0Sk%25uR4SqVo7nzuscCJzL1HFo0KE0pODR5YgMYF8m2mlDCRwzky2o3eED89RpC0vQFju1dWS2aOIXRTne0IqQmSOPL4Nagd5HBeMnTN7YZM13ALV91KM4PgXAqUBM10tjCdaLz2aKOHkXscCdFHmhFUTBynagd94fX78RXL3hAtUDIWia",
        "width": 769,
        "height": 362
      }
    ]
  },
  "i4": {
    "slug": "i4",
    "oemId": "bmw",
    "oemName": "BMW",
    "name": "i4",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Not published with active public photography on official BMW India portal; typographic spec plate active."
  },
  "5-series-lwb": {
    "slug": "5-series-lwb",
    "oemId": "bmw",
    "oemName": "BMW",
    "name": "5 Series LWB",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/5-series-lwb.webp",
    "sourceUrl": "https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331S%25NrnF94fX5jHS9WZFSrS6SvdKMPVYVA6WhbNm6piPo90yYhAbHi4TmtY9%25wc3OleiftxdIysw178zBPltECUkebp7slGAMsGCrXpFhNBlZQ6Ko7%25XRaYWH%25ZQ5nmP%25TFagOybQMmnvIT9alSO2B3inXvIjedwOj7BDMztIl0eqhk7BXuMLoACeQThJHFlMNfou%25KXh4ZHSfWQosC%25V1PaHr%25fNEbn%25VV10s9OfD1E4riIXv0scZwBQh5rxRteapDZ857Mn6yRUgChOrW5Gvloqmlgp2XHLyrv6jQ%25JTb2YDafuiAjmqn1SwtDyLOEVkpqTJIsNVeL3uBr0PwJdSeZ4GNuzVMRPsmSkNh5NqiVA0og0LNNF4Hv4Dt0Kc%252cmd4Wxfjxt2cP81D8cnxbUEqUGY89GsLGbmUiprJp9eGw6Zu7InptYRSCwc67m5Vj1vYCyKyqYAxEw8S%25zxbZUCqPJ8snXMDdSk%25oaBMh3YdqfRQXJptvX%25oKNHkJEPuJ4Ws02U4Sc1QZD%25Vijy2oIj4FzWWhcW7jTGpl6JlMiXFXRTZGEIBQmSnLcTifG7ZWYgMyk4OoAmvjD5Ga2LWD3gXAjHd1vv6OpVqLJ2aKrlUJ4nedFf4hJPR9Y7vmZ7dlBywHS9Y3BUO30HVjr7sYFuMw4h",
    "width": 1128,
    "height": 922,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/5-series-lwb/front.webp",
        "sourceUrl": "https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331S%25NrnF94fX5jHS9WZFSrS6SvdKMPVYVA6WhbNm6piPo90yYhAbHi4TmtY9%25wc3OleiftxdIysw178zBPltECUkebp7slGAMsGCrXpFhNBlZQ6Ko7%25XRaYWH%25ZQ5nmP%25TFagOybQMmnvIT9alSO2B3inXvIjedwOj7BDMztIl0eqhk7BXuMLoACeQThJHFlMNfou%25KXh4ZHSfWQosC%25V1PaHr%25fNEbn%25VV10s9OfD1E4riIXv0scZwBQh5rxRteapDZ857Mn6yRUgChOrW5Gvloqmlgp2XHLyrv6jQ%25JTb2YDafuiAjmqn1SwtDyLOEVkpqTJIsNVeL3uBr0PwJdSeZ4GNuzVMRPsmSkNh5NqiVA0og0LNNF4Hv4Dt0Kc%252cmd4Wxfjxt2cP81D8cnxbUEqUGY89GsLGbmUiprJp9eGw6Zu7InptYRSCwc67m5Vj1vYCyKyqYAxEw8S%25zxbZUCqPJ8sn3cwv6OaiCXQU4GZIH9b5NF1bOayjn65exGuqTMDESqvLB9lyD%25Vijy2oedBuzHuxXgEsUrOUd0GLGwgiEPyTpRBYnHg0KExiuZ7d5DomkqRCXQtE6lnuQv7GqXA2WCCrmseanOl6J9U1OoY32LKozOSArt3v4aOoub5imC2yRCzXeTt%25VimdeGId46aplCrmKSht90Et2YI3b4gQkWC",
        "width": 769,
        "height": 362
      }
    ]
  },
  "i5-lwb": {
    "slug": "i5-lwb",
    "oemId": "bmw",
    "oemName": "BMW",
    "name": "i5 LWB",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/i5-lwb.webp",
    "sourceUrl": "https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331S%25NrnF94fX5jHS9WZFSrS6GUbKMPVYp9GWhbNmQtOPo90ya6fbHi4TnFt9%25wc3OK8iftxdIfxw178zBuntECUkeih7slGAMhYCrXpFhYzlZQ6KCIpXRaYWltLQ5nmPX7RagOybQginvIT9atSO2B3in7qIjedwOCYBDMztIuoeqhk7BVEMLoACefwhJHFlM1hou%25KXhJJHSfWQovz%25V1PaH2%25fNEbnC5V10s9OleZE4riIXU2scZwBQGLrxRteapmZ857MnsKRUgChDYC5Gvloqmsgp2XHLyPv6jQ%25J9k2YDafuiwjmqn1SzGDyLOEVSBqTJIsNWiL3uBr0UVJdSeZWEYuzVMRVD9SkNh5NqVVA0og0jwNF4Hv4Y30Kc%252c0Q4WxfjxKpcP81D8WOxbUEqUlD89GsLwnQUiprJthYGw6Zu7i4ptYRS2pc672mnVt0YgMIfSKcPrEeHf1FdKVZCNI0TQLIrEi8sP05t40GwgUJmGcpRB2SrxlukJEouG9Www1pwauAyTO30OflI9IjA2y5oHBzcMNpAlZya2wdqfkPGhEbzLuSDyeJNwSFqIbusKfEL3hTxVN0JeivOm0GM%25K9ZG10tjCdaLz2aKOHkXscCdFHmhFUsxuvagd94fXG1",
    "width": 1128,
    "height": 922,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/i5-lwb/front.webp",
        "sourceUrl": "https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331S%25NrnF94fX5jHS9WZFSrS6GUbKMPVYp9GWhbNmQtOPo90ya6fbHi4TnFt9%25wc3OK8iftxdIfxw178zBuntECUkeih7slGAMhYCrXpFhYzlZQ6KCIpXRaYWltLQ5nmPX7RagOybQginvIT9atSO2B3in7qIjedwOCYBDMztIuoeqhk7BVEMLoACefwhJHFlM1hou%25KXhJJHSfWQovz%25V1PaH2%25fNEbnC5V10s9OleZE4riIXU2scZwBQGLrxRteapmZ857MnsKRUgChDYC5Gvloqmsgp2XHLyPv6jQ%25J9k2YDafuiwjmqn1SzGDyLOEVSBqTJIsNWiL3uBr0UVJdSeZWEYuzVMRVD9SkNh5NqVVA0og0jwNF4Hv4Y30Kc%252c0Q4WxfjxKpcP81D8WOxbUEqUlD89GsLwnQUiprJthYGw6Zu7i4ptYRS2pc672mnVt0YgMFpXL3helnIBmGy2oWj7D89R7hekuM3D%256y4VAfS5cVLNHCOkSrxlukJE%25KH4Ws46Iq5gmvhmKUyNyXql5tkATjHdMsqUi56l42aKDSEzPVjnIBQ53OM4BLayVIbJKPnvzg%25eMhO30CmRhEdFJNiEWhcbvQFLGehE47DlznJkjnWI%25AQrxlzK%25yoKGr8S2nvzic1QCU5QJdoF7GqBPwn",
        "width": 769,
        "height": 362
      }
    ]
  },
  "z4": {
    "slug": "z4",
    "oemId": "bmw",
    "oemName": "BMW",
    "name": "Z4",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Not published with active public photography on official BMW India portal; typographic spec plate active."
  },
  "x5": {
    "slug": "x5",
    "oemId": "bmw",
    "oemName": "BMW",
    "name": "X5",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/x5.webp",
    "sourceUrl": "https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331S%25NrnF94fX5jHS9WZFSrCWcFtTjO3GgiTQdjcjs63azDxDr3dnkq8qTxzOALULgPkIFJG8xWABKupUmFFeWS6GyBKMPVYpeOWhbNm6MpPo90yYw6bHi4Tmtb9%25wc3OleiftxdIWCw178zBPftECUkeRv7slGAM5VCrXpFhkDlZQ6KomkXRaYWlBOQ5nmPXFYagOybQCunvIT9algO2B3in7qIjedwO45BDMztIS1eqhk7BNeMLoACefwhJHFlMLLou%25KXhgoHSfWQtZu%25V1Pa7cPfNEbnCxg10s9Ol8DE4riIXfkscZwBvq4rxRte2ptZ857Mj61RUgChDYK5Gvloqllgp2XHLbzv6jQ%25J9i2YDafuJOjmqn1SFbDyLOEVxuqTJIsFNgL3uBru2PJdSeZSjuuzVMRVv9SkNh5NpyVA0og095NF4Hv4NX0Kc%252cFG4WxfjbSccP81D9QlxbUEqiep89GsL5lRUi5pXJ9SGZIaoLkNF1%25OMoHzykJEgnu7YCja1%25P4fFSr9VSxbZcDpxN8sn5L10tq3D%25eqxWAbbH8blqd6YQmSQo59Aagd56reMnTNIu8dtE6l5by2o3FxB%25KTjqLv6ODubLz2aKqfUKTjmBY0JuSDOPRQpSxIhkWExHS9gwyljT5lkQM37fNwyzMpBzcf0qRlZyWVo7xH",
    "width": 1128,
    "height": 922,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/x5/front.webp",
        "sourceUrl": "https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331S%25NrnF94fX5jHS9WZFSrCWcFtTjO3GgiTQdjcjs63azDxDr3dnkq8qTxzOALULgPkIFJG8xWABKupUmFFeWS6GyBKMPVYpeOWhbNm6MpPo90yYw6bHi4Tmtb9%25wc3OleiftxdIWCw178zBPftECUkeRv7slGAM5VCrXpFhkDlZQ6KomkXRaYWlBOQ5nmPXFYagOybQCunvIT9algO2B3in7qIjedwO45BDMztIS1eqhk7BNeMLoACefwhJHFlMLLou%25KXhgoHSfWQtZu%25V1Pa7cPfNEbnCxg10s9Ol8DE4riIXfkscZwBvq4rxRte2ptZ857Mj61RUgChDYK5Gvloqllgp2XHLbzv6jQ%25J9i2YDafuJOjmqn1SFbDyLOEVxuqTJIsFNgL3uBru2PJdSeZSjuuzVMRVv9SkNh5NpyVA0og095NF4Hv4NX0Kc%252cFG4WxfjbSccP81D9QlxbUEqiep89GsL5lRUi5pXJ9SGZIz87jmBOtXanpx65efwgK4WsiBO3qImvhU6VJdoLrNJjuMwQ3L10tq3D%25hkMVAfVUa2rZpRBpktNq672tr93dYgMyIf2cPrUtV5lkvL%25TFJgXanCrmQIVnjl6JaK1JgXRTZhOIBQmSwpsB%25yzDuP%25ABNKRCzjxOB%25VivtTXD3gXAahdC10tTkh6ekxmOYQXRTPNHCwcrCDyezix2nFbX",
        "width": 769,
        "height": 362
      }
    ]
  },
  "m2": {
    "slug": "m2",
    "oemId": "bmw",
    "oemName": "BMW",
    "name": "M2",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/m2.webp",
    "sourceUrl": "https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331S%25NrnF94fX5jHS9WZFSrS6JdSeZeq7uzVMRMrFSkNh5hHrVA0ogR%258NF4Hv5Ad0Kc%252gF54WxfjvUgcP81D2G1xbUEqjpI89GsLz06UiprJ84aGw6ZuUciptYRSGtP67m5Vp7xYCygN6ComlTv0YxryX324mwTTQdjcybX3azDxT%25odnkq83tuzOALUdzCkIFtF0kimvay8RbmlDTI0Ccy2oeENP89RrhfEsWkP05q4ycdnueRrtGZ9cvCxc672pST68YgMDNRUQVFSr%25V6wb77sY7OVK3dBzcB4gB0eqKo3GIf3kLNHCOv53LymiifG%250hlXw8j7guGFe0P%25dxEaUmJCOy8sZR10trgdRpEiyZI6vAscC4D5gvrt3H9NvJ7Q6TeJnvzfAxPs8%25P69XUKIjAxpXNCpLIDZHPoxT2aKJn",
    "width": 1128,
    "height": 922,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/m2/front.webp",
        "sourceUrl": "https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331S%25NrnF94fX5jHS9WZFSrS6JdSeZeq7uzVMRMrFSkNh5hHrVA0ogR%258NF4Hv5Ad0Kc%252gF54WxfjvUgcP81D2G1xbUEqjpI89GsLz06UiprJ84aGw6ZuUciptYRSGtP67m5Vp7xYCygN6ComlTv0YxryX324mwTTQdjcybX3azDxT%25odnkq83tuzOALUdzCkIFtF0kimvay8RbmlDTI0Ccy2oWYauzHhQIeMT63D%25ZqxLGwglHhFVozL1m3x0KENv80u4fXBFNRUQVFSr1PfxbZxmeJv2TjHTo7Th3aJkvEyKvDnMA8mCtvn5R00KEFhzUG4fXx7IEL3hSF2%25P61RO8m5fbiwWhc972wsP05iyrCqbH8oQt7C9cvANMCOxprg3OYCjyHWpsJtCO2k1F8brUfbYiQGWBDF86Q0l6Jct49bH83jnWALhWrxlpkJEwmdb",
        "width": 769,
        "height": 362
      }
    ]
  },
  "x7": {
    "slug": "x7",
    "oemId": "bmw",
    "oemName": "BMW",
    "name": "X7",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/x7.webp",
    "sourceUrl": "https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331S%25NrnF94fX5jHS9WZFSrS6SvUKMPVYV2zWhbNmNFvPo90y0EObHi4TmHB9%25wc3ykiiftxdTgDw178z3fTtECUkdX37slGAzQGCrXpFhOalZQ6KownXRaYWHtLQ5nmP%257RagOybfDJnvIT91QsO2B3iEzPIjedwOH3BDMztI9deqhk7BiDMLoACeOvhJHFlMIxou%25KXhBJHSfWQoZY%25V1PaHIGfNEbn%25Bc10s9Of8ZE4riI1l3scZwBEXnrxRtesCZZ857Mr2eRUgChZ875GvloRV5gp2XHBJGv6jQ%25eTQ2YDafM3Vjmqn1hdmDyLOEoz8qTJIsHkeL3uBr%25DCJdSeZ4gmuzVMRcKDSkNh5xWlVA0og8PQNF4HvUnd0Kc%252GiJ4WxfjpGEcP81D6lnxbUEqYdX89GsLmzbUiprJXSkGw6Zu6T4ptYRSY0O67m5VmFbYCygNyOomlTv0TceyX3243xZTQdjcdzh3azDxzkcdnkq8ImzzOALUf3kkIFJG18TABK7K4Awy2nTU59yXq3B4lxTjHMs0bUi5Zo1srPAb4gLqcxzOSM5Z7pRix2l8xYCj6V3YUmvhq05GaNKVZfNYt9CCrmCINWdzekxeT6MsMLWHdpB1dAJ0%25lI2gndxXww1pf4oXQtUDCvSpKM4bfz8snGyulITUrR5E47Zvz56swTRBYhrrxlcqgv2Z7d%25i02uCaY3MuO2k1F8brUfbYiQGWBDF86Q0l6JBqR%25bH83jnWuO",
    "width": 1128,
    "height": 922,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/x7/front.webp",
        "sourceUrl": "https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331S%25NrnF94fX5jHS9WZFSrS6SvUKMPVYV2zWhbNmNFvPo90y0EObHi4TmHB9%25wc3ykiiftxdTgDw178z3fTtECUkdX37slGAzQGCrXpFhOalZQ6KownXRaYWHtLQ5nmP%257RagOybfDJnvIT91QsO2B3iEzPIjedwOH3BDMztI9deqhk7BiDMLoACeOvhJHFlMIxou%25KXhBJHSfWQoZY%25V1PaHIGfNEbn%25Bc10s9Of8ZE4riI1l3scZwBEXnrxRtesCZZ857Mr2eRUgChZ875GvloRV5gp2XHBJGv6jQ%25eTQ2YDafM3Vjmqn1hdmDyLOEoz8qTJIsHkeL3uBr%25DCJdSeZ4gmuzVMRcKDSkNh5xWlVA0og8PQNF4HvUnd0Kc%252GiJ4WxfjpGEcP81D6lnxbUEqYdX89GsLmzbUiprJXSkGw6Zu6T4ptYRSY0O67m5VmFbYCygNyOomlTv0TceyX3243xZTQdjcdzh3azDxzkcdnkq8ImzzOALUf3kkIFJG18TABK7K4Awy2nTU59yXq3B4lxTjHPmnSk%25oaBMh3YdqfRZLJptvX%25oKNHkJEyd84Ws02U4Sc1QeK05GaNKVZEb189R8yMu2j3D%253grdbdnuA2sTW2qOhFUyl7Y2%25G44WsKokGpc1Q8CBsJdoVKjfbYE5IUyg19wtPoxiCjtrb4gwTZz99%25UHa7Clix2F0hlI86ZvdImlDT%25P6ru7lIjAEKU9ZG19mwapPeqKUYa4XYueL5f9%25UdDOPFJoPZ8X6Austyz9",
        "width": 769,
        "height": 362
      }
    ]
  },
  "ix": {
    "slug": "ix",
    "oemId": "bmw",
    "oemName": "BMW",
    "name": "iX",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Not published with active public photography on official BMW India portal; typographic spec plate active."
  },
  "m4-competition": {
    "slug": "m4-competition",
    "oemId": "bmw",
    "oemName": "BMW",
    "name": "M4 Competition",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/m4-competition.webp",
    "sourceUrl": "https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331S%25NrnF94fX5jHS9WZFSrS6SvUKMPVYVAgWhbNmNMMPo90yYc7bHi4Tmoe9%25wc3yHmiftxdTCyw178z3lLtECUkebX7slGAt9ECrXpF7r%25lZQ6KCZiXRaYWl98Q5nmPXEaagOybQ%255nvIT9aNSO2B3in0RIjedwOrABDMztIAzeqhk7BZeMLoAC9L2hJHFlisjou%25KXwrJHSfWQtOE%25V1Pa7cPfNEbnCxg10s9Ol8qE4riIXfOscZwBvq4rxRte2pfZ857Mj6ARUgChDYK5GvloqPdgp2XHLb9v6jQ%25JLn2YDafuAPjmqn1ScFDyLOEVu%25qTJIsFfSL3uBrK66JdSeZWCuuzVMRPonSkNh5NqVVA0og0jTNF4Hv4Dt0Kc%252cmd4WxfjxvOcP81D87jxbUEqUJX89GsLGuHUiprJp9eGw6Zu6aTptYRSYnu67m5Vl8YYCygNXMBmlTv0qbCyX3P3JyKUr7GN1AUi5pXJ9SGZIaoLkNF1%25OMoHzykJEy5DHYCja1%25P4fFSr9VSxbZcDpxN8sn5L10tq3D%25eqxWAbbH8blqd6YQmSQzZfaagd56reMnTNIu8dtE6l5by2o3FxB%25KTjqLv6ODubLz2aKqfkSmjmBY0JuSDOPRQpSxIhkWExHS9gwyljT5lkQM37fNwyzMpBzcf0qRlZyWVo7xH",
    "width": 1128,
    "height": 922,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/m4-competition/front.webp",
        "sourceUrl": "https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331S%25NrnF94fX5jHS9WZFSrS6SvUKMPVYVAgWhbNmNMMPo90yYc7bHi4Tmoe9%25wc3yHmiftxdTCyw178z3lLtECUkebX7slGAt9ECrXpF7r%25lZQ6KCZiXRaYWl98Q5nmPXEaagOybQ%255nvIT9aNSO2B3in0RIjedwOrABDMztIAzeqhk7BZeMLoAC9L2hJHFlisjou%25KXwrJHSfWQtOE%25V1Pa7cPfNEbnCxg10s9Ol8qE4riIXfOscZwBvq4rxRte2pfZ857Mj6ARUgChDYK5GvloqPdgp2XHLb9v6jQ%25JLn2YDafuAPjmqn1ScFDyLOEVu%25qTJIsFfSL3uBrK66JdSeZWCuuzVMRPonSkNh5NqVVA0og0jTNF4Hv4Dt0Kc%252cmd4WxfjxvOcP81D87jxbUEqUJX89GsLGuHUiprJp9eGw6Zu6aTptYRSYnu67m5Vl8YYCygNXMBmlTv0qbCyX3P3JyKUr7GN1AUi5pXJ9SGZIz87jmBOtXanpx65ex%25rn4WsiBO3qImvhU6VJdoLrNJjuMwQ3L10tq3D%25hkMVAfVUa2rZpRBpjiK6672tr93dYgMyIf2cPrUtV5lkvL%25TFJgXanCrmQIVnjl6JaKDBRXRTZhOIBQmSwpsB%25yzDuP%25ABNKRCzjxOB%25VivtTXD3gXAahdC10tTkh6ekxmOYQXRTPNHCwcrCDyezix2nFbX",
        "width": 769,
        "height": 362
      }
    ]
  },
  "7-series": {
    "slug": "7-series",
    "oemId": "bmw",
    "oemName": "BMW",
    "name": "7 Series",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/7-series.webp",
    "sourceUrl": "https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331S%25NrnF94fX5jHS9WZFSrS6SvdKMPVYVA6WhbNmN1IPo90yY6wbHi4Tmlo9%25wc3yHmiftxdTCyw178z3lAtECUkeao7slGAMdRCrXpFhialZQ6KowqXRaYWHRYQ5nmP%25i2agOybfxMnvIT918xO2B3iEa9IjedwsnZBDMztrAQeqhk7ZFiMLoACe1khJHFlMtVou%25KXhB8HSfWQoeu%25V1PaHVZfNEbn%25Bp10s9OfeuE4riI1MKscZwBESrrxRtesVzZ857Mrd0RUgChZY25GvloRycgp2XH5Tvv6jQ%25g3S2YDafvd%25jmqn12MbDyLOEjS%25qTJIsDyzL3uBrqTIJdSeZL33uzVMRJpuSkNh5E8zVA0ogsjcNF4HvrbH0Kc%252Z964WxfjRi7cP81D50BxbUEqY2189GsLmjjUiprJyCrGw6ZuTlcptYRS3U667m5VdaxYCygNzdamlTv0kB%25yX324BVwTQdjceE33azDxzYodnkq8kmzzOALUA6lkIFJGFYfABKupK7QFeWS6WfpKMPVYPK5WhbNmbTLPo90y9i7bHi4TioC9%25wc3wHDiftxdE2gw178zsultECUkr1P7slGAZEQCrXpFyChlZQhQ3le9cEiANI9%25UwZ3Hzix25JTOABNSvqJunlO30xgmw7sY5NShKVBzcHkzPoxWmwPAb4gUTNF1yQmSDyPMIoouboryat7RCzReT8Q5GaUtcDqgXA2dba10trUol6JQBPjSeXYyTptvmdoTn65eyVpJXYCj7F3dzmvh8RwzP2LOM0PuzHGflrYXUrORqQEVAflnqwjnWVFy8rxlMkJEPu",
    "width": 1128,
    "height": 922,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/7-series/front.webp",
        "sourceUrl": "https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331S%25NrnF94fX5jHS9WZFSrS6SvdKMPVYVA6WhbNmN1IPo90yY6wbHi4Tmlo9%25wc3yHmiftxdTCyw178z3lAtECUkeao7slGAMdRCrXpFhialZQ6KowqXRaYWHRYQ5nmP%25i2agOybfxMnvIT918xO2B3iEa9IjedwsnZBDMztrAQeqhk7ZFiMLoACe1khJHFlMtVou%25KXhB8HSfWQoeu%25V1PaHVZfNEbn%25Bp10s9OfeuE4riI1MKscZwBESrrxRtesVzZ857Mrd0RUgChZY25GvloRycgp2XH5Tvv6jQ%25g3S2YDafvd%25jmqn12MbDyLOEjS%25qTJIsDyzL3uBrqTIJdSeZL33uzVMRJpuSkNh5E8zVA0ogsjcNF4HvrbH0Kc%252Z964WxfjRi7cP81D50BxbUEqY2189GsLmjjUiprJyCrGw6ZuTlcptYRS3U667m5VdaxYCygNzdamlTv0kB%25yX324BVwTQdjceE33azDxzYodnkq8kmzzOALUA6lkIFJGFYfABKupK7QFeWS6WfpKMPVYPK5WhbNmbTLPo90y9i7bHi4TioC9%25wc3wHDiftxdE2gw178zsultECUkr1P7slGAZEQCrXpFyChlZQhQ3le9cEiANI9%25UwZ3Hzix2nbEYCjv1Z5gwPtUDJfcAKM4%25jvQy2CpL9tk3aJTcA3YdqfRQTNF1yQmSLOqkIVk956cxw8jw3gfptE61cHQa7Gql2V6Whc91kUrOpTSXB3GZ5gscCR2kgYrt35esOGZ8XxLv2jRCzfw4jSlnmdhSIjAe8snYPvjSk%25p1XZmQGZI5LasNF1XOLtDOPCv7RZ8XhAusfWcsmlDn%25P6gBoZ",
        "width": 769,
        "height": 362
      }
    ]
  },
  "i7": {
    "slug": "i7",
    "oemId": "bmw",
    "oemName": "BMW",
    "name": "i7",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/i7.webp",
    "sourceUrl": "https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331S%25NrnF94fX5jHS9WZFSrS6S%25nKMPVYpG9WhbNm67MPo90yYw6bHi4Tmtd9%25wc3OleiftxdIysw178zBPltECUkeb27slGAMsGCrXpFhP5lZQ6Ko0IXRaYWH40Q5nmP%25lWagOybfXEnvIT91dCO2B3iEzPIjedwOH3BDMztI9Jeqhk7Bn4MLoACeOqhJHFlMJEou%25KXhn8HSfWQoOq%25V1PaHIkfNEbn%25L110s9OfJTE4riI1ySscZwBEG5rxRtes6NZ857MrYRRUgChZmL5GvloRyhgp2XH5IKv6jQ%25gLh2YDafv6Ajmqn12Y3DyLOEjmnqTJIsDyyL3uBrqUkJdSeZLGauzVMRJpuSkNh5u4DVA0ogsUkNF4HvrDx0Kc%252Z9%254WxfjRiYcP81D5wCxbUEqg4e89GsLvKzUiprJyDsGw6ZuTqqptYRS3XR67m5VdQ8YCygNzpmmlTv0kOUyX324AkOTQdjcFM13azDxM07dnkq8hrzzOALUAy%25kIFJGFTAABKupKm1FeWS6WCaKMPVYPK5WhbNmbTLPo90y9h7bHi4Tioj9%25wc31v5iftxdEJCw178zsfWtECUkr1X7slGAm7hCrXMXTCBb419kVObH8irTod9cvRLynkIVugDLJaCnTN95YZtE6RVuMFSId4ozdWhcKYiWkP058yVAfmXYujmWeOhhJPhsmQwtZ7dZByY8RUQ8w4jD5lkv3PQfNws8hCpLXIW2uBl6myGwgY3hyapRBmSnAb672tAT3dYgMxZidWvqneNWJdoU%25Cs6l8snZDX1Sk%25CaDi2aKSAmxscCezL1WJ",
    "width": 1128,
    "height": 922,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/i7/front.webp",
        "sourceUrl": "https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331S%25NrnF94fX5jHS9WZFSrS6S%25nKMPVYpG9WhbNm67MPo90yYw6bHi4Tmtd9%25wc3OleiftxdIysw178zBPltECUkeb27slGAMsGCrXpFhP5lZQ6Ko0IXRaYWH40Q5nmP%25lWagOybfXEnvIT91dCO2B3iEzPIjedwOH3BDMztI9Jeqhk7Bn4MLoACeOqhJHFlMJEou%25KXhn8HSfWQoOq%25V1PaHIkfNEbn%25L110s9OfJTE4riI1ySscZwBEG5rxRtes6NZ857MrYRRUgChZmL5GvloRyhgp2XH5IKv6jQ%25gLh2YDafv6Ajmqn12Y3DyLOEjmnqTJIsDyyL3uBrqUkJdSeZLGauzVMRJpuSkNh5u4DVA0ogsUkNF4HvrDx0Kc%252Z9%254WxfjRiYcP81D5wCxbUEqg4e89GsLvKzUiprJyDsGw6ZuTqqptYRS3XR67m5VdQ8YCygNzpmmlTv0kOUyX324AkOTQdjcFM13azDxM07dnkq8hrzzOALUAy%25kIFJGFTAABKupKm1FeWS6WCaKMPVYPK5WhbNmbTLPo90y9h7bHi4Tioj9%25wc31v5iftxdEJCw178zsfWtECUkr1X7slGAm7hCrXMXTCBb419kVObH8irTod9cvaP1672gfrR5iWw8jz%254oFe0H2gXmv7GqbwzTQLy4kT63D%25ZXyVAfmXYuqnDzOSzbRp4cix2iT5Zfw1pf4oXQtUDCvSpKM4bfz8snGyulITUrR5E47Zvz56swTRBYqVrxlcqgv2Z7d%25i02uCaY3MuO2kBxEa6Wg2uzHGflrYXUrORqQEVAflnqwjnWVFy8rxlMkJE%25K4EYCjaHWp5Ihr",
        "width": 769,
        "height": 362
      }
    ]
  },
  "m5": {
    "slug": "m5",
    "oemId": "bmw",
    "oemName": "BMW",
    "name": "M5",
    "status": "acquired",
    "licenseStatus": "development-only-unreviewed",
    "localPath": "/cars/m5.webp",
    "sourceUrl": "https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331S%25NrnF94fX5jHS9WZFSrS6Sk5KMPVYVQ5WhbNm6krPo90yYhBbHi4TmoY9%25wc3y7miftxdTCxw178zBTrtECUkebX7slGAM96CrXpFht0lZQ6KomXXRaYWHyNQ5nmPX7JagOybQC5nvIT9avUO2B3in7VIjedwOCYBDMztIsjeqhk7BxvMLoACeNshJHFlMgPou%25KXhP6HSfWQosC%25V1PaHr%25fNEbn%25jV10s9OfDFE4riI1qEscZwBE5HrxRteajcZ857MnHvRUgChOYS5GvloIZ0gp2XHLyrv6jQ%25JTP2YDafu39jmqn1SwFDyLOEVt7qTJIsNA6L3uBr0NMJdSeZ4btuzVMRcp9SkNh5brhVA0og9TTNF4Hvia00Kc%252w1e4WxfjxSccP81D8JkxbUEqUuX89GsLGdFUiprJpXLGw6Zu6VnptYRSYN167m5VmtoYCygNyIbmlTv0QGyyX324aoMTQdjcJ3P3az9zS3PpRl64sKptvYaSwN65eO%25uF4Ws1Bo%25fA3FSr8VOfyXqOs19xEWNRw0NUi58LYU4GZIvuscCJzL1hJUbKiifGiQJkmynTNnA5J2O2kemxaom3juMwQRrmj6pPPoxhSBt7b4giZqxzOSFhy0%25lcpDwQ64fEsHS91Zys8%25P6EaURNfNwVvrZR19mMWuRDiCUYODXRTod0Ff4hFUW7ckagd087uw8javEMFe0Y5lkDX",
    "width": 1128,
    "height": 922,
    "angles": [
      {
        "angle": "front",
        "localPath": "/cars/m5/front.webp",
        "sourceUrl": "https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-7331S%25NrnF94fX5jHS9WZFSrS6Sk5KMPVYVQ5WhbNm6krPo90yYhBbHi4TmoY9%25wc3y7miftxdTCxw178zBTrtECUkebX7slGAM96CrXpFht0lZQ6KomXXRaYWHyNQ5nmPX7JagOybQC5nvIT9avUO2B3in7VIjedwOCYBDMztIsjeqhk7BxvMLoACeNshJHFlMgPou%25KXhP6HSfWQosC%25V1PaHr%25fNEbn%25jV10s9OfDFE4riI1qEscZwBE5HrxRteajcZ857MnHvRUgChOYS5GvloIZ0gp2XHLyrv6jQ%25JTP2YDafu39jmqn1SwFDyLOEVt7qTJIsNA6L3uBr0NMJdSeZ4btuzVMRcp9SkNh5brhVA0og9TTNF4Hvia00Kc%252w1e4WxfjxSccP81D8JkxbUEqUuX89GsLGdFUiprJpXLGw6Zu6VnptYRSYN167m5VmtoYCygNyIbmlTv0QGyyX324aoMTQdjcJ3P3az9zS3PpRl64sKptvYaSwN65eAGlqTMBCaOIYUmvhu2tIxbZtMBzJeTjHpm0Sk%25uR4SqVo7nzuscCJzL1HFo0KE0pODR5YgMYqtOlmlD3R%256kRvXId4pw9RXrsSSk%25zBTcxVo70ia%25jmBLz5hFUHsQ4proKPbABNWi5bfFSrP61wMKM4eC9iwWNRduIwQ081ZmQGwg6MA8fD9wQ53Hz4K1coKGPCxAnvz4UCStUDn2shKM4mgXAdjBA10t83D%25bpyK",
        "width": 769,
        "height": 362
      }
    ]
  },
  "xm": {
    "slug": "xm",
    "oemId": "bmw",
    "oemName": "BMW",
    "name": "XM",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Not published with active public photography on official BMW India portal; typographic spec plate active."
  },
  "gla": {
    "slug": "gla",
    "oemId": "mercedes",
    "oemName": "Mercedes-Benz",
    "name": "GLA",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Mercedes-Benz India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "cla-electric": {
    "slug": "cla-electric",
    "oemId": "mercedes",
    "oemName": "Mercedes-Benz",
    "name": "CLA Electric",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Mercedes-Benz India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "c-class": {
    "slug": "c-class",
    "oemId": "mercedes",
    "oemName": "Mercedes-Benz",
    "name": "C-Class",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Mercedes-Benz India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "glc": {
    "slug": "glc",
    "oemId": "mercedes",
    "oemName": "Mercedes-Benz",
    "name": "GLC",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Mercedes-Benz India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "glc-electric": {
    "slug": "glc-electric",
    "oemId": "mercedes",
    "oemName": "Mercedes-Benz",
    "name": "GLC Electric",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Mercedes-Benz India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "e-class-lwb": {
    "slug": "e-class-lwb",
    "oemId": "mercedes",
    "oemName": "Mercedes-Benz",
    "name": "E-Class LWB",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Mercedes-Benz India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "gle": {
    "slug": "gle",
    "oemId": "mercedes",
    "oemName": "Mercedes-Benz",
    "name": "GLE",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Mercedes-Benz India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "cle-cabriolet": {
    "slug": "cle-cabriolet",
    "oemId": "mercedes",
    "oemName": "Mercedes-Benz",
    "name": "CLE Cabriolet",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Mercedes-Benz India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "s-class": {
    "slug": "s-class",
    "oemId": "mercedes",
    "oemName": "Mercedes-Benz",
    "name": "S-Class",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Mercedes-Benz India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "eqs": {
    "slug": "eqs",
    "oemId": "mercedes",
    "oemName": "Mercedes-Benz",
    "name": "EQS",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Mercedes-Benz India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "eqs-suv": {
    "slug": "eqs-suv",
    "oemId": "mercedes",
    "oemName": "Mercedes-Benz",
    "name": "EQS SUV",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Mercedes-Benz India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "gls": {
    "slug": "gls",
    "oemId": "mercedes",
    "oemName": "Mercedes-Benz",
    "name": "GLS",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Mercedes-Benz India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "v-class": {
    "slug": "v-class",
    "oemId": "mercedes",
    "oemName": "Mercedes-Benz",
    "name": "V-Class",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Mercedes-Benz India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "maybach-eqs-suv": {
    "slug": "maybach-eqs-suv",
    "oemId": "mercedes",
    "oemName": "Mercedes-Benz",
    "name": "Maybach EQS SUV",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Mercedes-Benz India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "maybach-gls": {
    "slug": "maybach-gls",
    "oemId": "mercedes",
    "oemName": "Mercedes-Benz",
    "name": "Maybach GLS",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Mercedes-Benz India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "g-class": {
    "slug": "g-class",
    "oemId": "mercedes",
    "oemName": "Mercedes-Benz",
    "name": "G-Class",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Mercedes-Benz India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "g-class-electric": {
    "slug": "g-class-electric",
    "oemId": "mercedes",
    "oemName": "Mercedes-Benz",
    "name": "G-Class Electric",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Mercedes-Benz India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "maybach-s-class": {
    "slug": "maybach-s-class",
    "oemId": "mercedes",
    "oemName": "Mercedes-Benz",
    "name": "Maybach S-Class",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Mercedes-Benz India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "a4": {
    "slug": "a4",
    "oemId": "audi",
    "oemName": "Audi",
    "name": "A4",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Audi India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "q3": {
    "slug": "q3",
    "oemId": "audi",
    "oemName": "Audi",
    "name": "Q3",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Audi India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "q3-sportback": {
    "slug": "q3-sportback",
    "oemId": "audi",
    "oemName": "Audi",
    "name": "Q3 Sportback",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Audi India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "a6": {
    "slug": "a6",
    "oemId": "audi",
    "oemName": "Audi",
    "name": "A6",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Audi India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "q5": {
    "slug": "q5",
    "oemId": "audi",
    "oemName": "Audi",
    "name": "Q5",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Audi India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "s5-sportback": {
    "slug": "s5-sportback",
    "oemId": "audi",
    "oemName": "Audi",
    "name": "S5 Sportback",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Audi India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "q7": {
    "slug": "q7",
    "oemId": "audi",
    "oemName": "Audi",
    "name": "Q7",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Audi India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "q8": {
    "slug": "q8",
    "oemId": "audi",
    "oemName": "Audi",
    "name": "Q8",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Audi India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "q8-e-tron": {
    "slug": "q8-e-tron",
    "oemId": "audi",
    "oemName": "Audi",
    "name": "Q8 e-tron",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Audi India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "q8-sportback-e-tron": {
    "slug": "q8-sportback-e-tron",
    "oemId": "audi",
    "oemName": "Audi",
    "name": "Q8 Sportback e-tron",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Audi India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "e-tron-gt": {
    "slug": "e-tron-gt",
    "oemId": "audi",
    "oemName": "Audi",
    "name": "e-tron GT",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Audi India portal returned WAF/403 challenge; typographic spec plate active."
  },
  "rs-q8": {
    "slug": "rs-q8",
    "oemId": "audi",
    "oemName": "Audi",
    "name": "RS Q8",
    "status": "unavailable-fallback",
    "licenseStatus": "typographic-plate-fallback",
    "localPath": null,
    "sourceUrl": "",
    "width": null,
    "height": null,
    "angles": [],
    "note": "Official Audi India portal returned WAF/403 challenge; typographic spec plate active."
  }
};

export const ASSET_SUMMARY = {
  totalModels: 177,
  acquiredCount: 136,
  fallbackCount: 41,
  totalAngleAssets: 436,
};
