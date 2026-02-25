'use client'

import { useState } from 'react'
import { Download } from 'lucide-react'

interface CustomerRow {
  companyName: string
  yearEstablished: string
  headquarters: string
  noOfEmployees: string
  revenueTurnover: string
  keyContactPerson: string
  designationRole: string
  emailAddress: string
  phoneWhatsApp: string
  linkedInProfile: string
  websiteURL: string
  homogenizerTypeRequired: string
  applicationArea: string
  budgetRange: string
  installationType: string
  engagementWithSuppliers: string
  preferredContactMethod: string
  responseSpeed: string
}

const sampleData: CustomerRow[] = [
  {
    companyName: 'Nestl\u00e9 S.A.',
    yearEstablished: '1866',
    headquarters: 'Vevey, Switzerland',
    noOfEmployees: '~275,000',
    revenueTurnover: '$94.4B (2024)',
    keyContactPerson: 'Marc Aurel',
    designationRole: 'Head of Process Engineering',
    emailAddress: 'marc.aurel@nestle.com',
    phoneWhatsApp: '+41 21 924 2111',
    linkedInProfile: 'linkedin.com/in/marcaurel',
    websiteURL: 'www.nestle.com',
    homogenizerTypeRequired: 'High-Pressure Homogenizer',
    applicationArea: 'Milk processing, beverage emulsification',
    budgetRange: 'Premium',
    installationType: 'Replacement / Capacity expansion',
    engagementWithSuppliers: 'High',
    preferredContactMethod: 'E Mail',
    responseSpeed: 'Fast (1-2 weeks)',
  },
  {
    companyName: 'Danone S.A.',
    yearEstablished: '1919',
    headquarters: 'Paris, France',
    noOfEmployees: '~100,000',
    revenueTurnover: '$29.5B (2024)',
    keyContactPerson: 'Sophie Laurent',
    designationRole: 'VP Manufacturing Operations',
    emailAddress: 'sophie.laurent@danone.com',
    phoneWhatsApp: '+33 1 44 35 20 20',
    linkedInProfile: 'linkedin.com/in/sophielaurent',
    websiteURL: 'www.danone.com',
    homogenizerTypeRequired: 'High-Pressure Homogenizer',
    applicationArea: 'Dairy homogenization, infant formula processing',
    budgetRange: 'Premium',
    installationType: 'New installation',
    engagementWithSuppliers: 'High',
    preferredContactMethod: 'Phone',
    responseSpeed: 'Fast (1-2 weeks)',
  },
  {
    companyName: 'Pfizer Inc.',
    yearEstablished: '1849',
    headquarters: 'New York, USA',
    noOfEmployees: '~83,000',
    revenueTurnover: '$58.5B (2024)',
    keyContactPerson: 'Dr. James Mitchell',
    designationRole: 'Director, Formulation R&D',
    emailAddress: 'james.mitchell@pfizer.com',
    phoneWhatsApp: '+1 212 733 2323',
    linkedInProfile: 'linkedin.com/in/jamesmitchell',
    websiteURL: 'www.pfizer.com',
    homogenizerTypeRequired: 'Ultrasonic Homogenizer',
    applicationArea: 'Cell disruption, nano-dispersion',
    budgetRange: 'Premium',
    installationType: 'New installation',
    engagementWithSuppliers: 'Medium',
    preferredContactMethod: 'E Mail',
    responseSpeed: 'Medium (2-4 weeks)',
  },
  {
    companyName: 'Roche Holding AG',
    yearEstablished: '1896',
    headquarters: 'Basel, Switzerland',
    noOfEmployees: '~100,000',
    revenueTurnover: '$66.8B (2024)',
    keyContactPerson: 'Dr. Klaus Berger',
    designationRole: 'Head of Bioprocess Development',
    emailAddress: 'klaus.berger@roche.com',
    phoneWhatsApp: '+41 61 688 1111',
    linkedInProfile: 'linkedin.com/in/klausberger',
    websiteURL: 'www.roche.com',
    homogenizerTypeRequired: 'Bead Mill Homogenizer',
    applicationArea: 'Cell disruption, protein extraction',
    budgetRange: 'Premium',
    installationType: 'Capacity expansion',
    engagementWithSuppliers: 'High',
    preferredContactMethod: 'B2B Portal',
    responseSpeed: 'Fast (1-2 weeks)',
  },
  {
    companyName: 'Unilever PLC',
    yearEstablished: '1929',
    headquarters: 'London, UK',
    noOfEmployees: '~127,000',
    revenueTurnover: '$62.0B (2024)',
    keyContactPerson: 'Rachel Green',
    designationRole: 'Global Procurement Manager',
    emailAddress: 'rachel.green@unilever.com',
    phoneWhatsApp: '+44 20 7822 5252',
    linkedInProfile: 'linkedin.com/in/rachelgreen',
    websiteURL: 'www.unilever.com',
    homogenizerTypeRequired: 'Rotor-Stator (Batch) Homogenizer',
    applicationArea: 'Emulsification, cosmetics blending',
    budgetRange: 'Medium',
    installationType: 'Replacement',
    engagementWithSuppliers: 'High',
    preferredContactMethod: 'Phone',
    responseSpeed: 'Fast (1-2 weeks)',
  },
  {
    companyName: 'BASF SE',
    yearEstablished: '1865',
    headquarters: 'Ludwigshafen, Germany',
    noOfEmployees: '~112,000',
    revenueTurnover: '$70.2B (2024)',
    keyContactPerson: 'Hans Weber',
    designationRole: 'Senior Process Engineer',
    emailAddress: 'hans.weber@basf.com',
    phoneWhatsApp: '+49 621 60 0',
    linkedInProfile: 'linkedin.com/in/hansweber',
    websiteURL: 'www.basf.com',
    homogenizerTypeRequired: 'Inline Homogenizer (In-Process)',
    applicationArea: 'Chemical dispersion, particle size reduction',
    budgetRange: 'Premium',
    installationType: 'New installation',
    engagementWithSuppliers: 'Medium',
    preferredContactMethod: 'E Mail',
    responseSpeed: 'Medium (2-4 weeks)',
  },
  {
    companyName: 'Amul (GCMMF)',
    yearEstablished: '1946',
    headquarters: 'Anand, India',
    noOfEmployees: '~36,000',
    revenueTurnover: '$8.5B (2024)',
    keyContactPerson: 'Rajesh Patel',
    designationRole: 'Plant Manager',
    emailAddress: 'rajesh.patel@amul.coop',
    phoneWhatsApp: '+91 2692 258506',
    linkedInProfile: 'linkedin.com/in/rajeshpatel',
    websiteURL: 'www.amul.com',
    homogenizerTypeRequired: 'High-Pressure Homogenizer',
    applicationArea: 'Milk processing, butter & cream emulsification',
    budgetRange: 'Medium',
    installationType: 'Capacity expansion',
    engagementWithSuppliers: 'High',
    preferredContactMethod: 'Phone',
    responseSpeed: 'Fast (1-2 weeks)',
  },
  {
    companyName: 'Thermo Fisher Scientific',
    yearEstablished: '2006',
    headquarters: 'Waltham, MA, USA',
    noOfEmployees: '~125,000',
    revenueTurnover: '$42.9B (2024)',
    keyContactPerson: 'Dr. Emily Chen',
    designationRole: 'Lab Equipment Specialist',
    emailAddress: 'emily.chen@thermofisher.com',
    phoneWhatsApp: '+1 781 622 1000',
    linkedInProfile: 'linkedin.com/in/emilychen',
    websiteURL: 'www.thermofisher.com',
    homogenizerTypeRequired: 'Ultrasonic Homogenizer',
    applicationArea: 'Cell lysis, sample preparation',
    budgetRange: 'Medium',
    installationType: 'New installation',
    engagementWithSuppliers: 'Low',
    preferredContactMethod: 'B2B Portal',
    responseSpeed: 'Slow (4+ weeks)',
  },
  {
    companyName: 'Fonterra Co-operative',
    yearEstablished: '2001',
    headquarters: 'Auckland, New Zealand',
    noOfEmployees: '~20,000',
    revenueTurnover: '$14.2B (2024)',
    keyContactPerson: 'Andrew McLeod',
    designationRole: 'Director of Manufacturing',
    emailAddress: 'andrew.mcleod@fonterra.com',
    phoneWhatsApp: '+64 9 374 9000',
    linkedInProfile: 'linkedin.com/in/andrewmcleod',
    websiteURL: 'www.fonterra.com',
    homogenizerTypeRequired: 'High-Pressure Homogenizer',
    applicationArea: 'Milk processing, whey protein dispersion',
    budgetRange: 'Premium',
    installationType: 'Replacement',
    engagementWithSuppliers: 'High',
    preferredContactMethod: 'E Mail',
    responseSpeed: 'Fast (1-2 weeks)',
  },
  {
    companyName: 'L\'Or\u00e9al S.A.',
    yearEstablished: '1909',
    headquarters: 'Clichy, France',
    noOfEmployees: '~87,000',
    revenueTurnover: '$44.1B (2024)',
    keyContactPerson: 'Marie Dubois',
    designationRole: 'Production Engineering Lead',
    emailAddress: 'marie.dubois@loreal.com',
    phoneWhatsApp: '+33 1 47 56 70 00',
    linkedInProfile: 'linkedin.com/in/mariedubois',
    websiteURL: 'www.loreal.com',
    homogenizerTypeRequired: 'Rotor-Stator (Batch) Homogenizer',
    applicationArea: 'Emulsification, suspension stabilization',
    budgetRange: 'Medium',
    installationType: 'Capacity expansion',
    engagementWithSuppliers: 'Medium',
    preferredContactMethod: 'Phone',
    responseSpeed: 'Medium (2-4 weeks)',
  },
  {
    companyName: 'Novartis AG',
    yearEstablished: '1996',
    headquarters: 'Basel, Switzerland',
    noOfEmployees: '~78,000',
    revenueTurnover: '$45.4B (2024)',
    keyContactPerson: 'Dr. Stefan Koenig',
    designationRole: 'Head of Pharmaceutical Sciences',
    emailAddress: 'stefan.koenig@novartis.com',
    phoneWhatsApp: '+41 61 324 1111',
    linkedInProfile: 'linkedin.com/in/stefankoenig',
    websiteURL: 'www.novartis.com',
    homogenizerTypeRequired: 'Bead Mill Homogenizer',
    applicationArea: 'Nano-dispersion, particle size reduction',
    budgetRange: 'Premium',
    installationType: 'New installation',
    engagementWithSuppliers: 'Medium',
    preferredContactMethod: 'E Mail',
    responseSpeed: 'Medium (2-4 weeks)',
  },
  {
    companyName: 'FrieslandCampina',
    yearEstablished: '2008',
    headquarters: 'Amersfoort, Netherlands',
    noOfEmployees: '~22,000',
    revenueTurnover: '$13.8B (2024)',
    keyContactPerson: 'Pieter van Dijk',
    designationRole: 'Technical Operations Manager',
    emailAddress: 'pieter.vandijk@frieslandcampina.com',
    phoneWhatsApp: '+31 33 713 3333',
    linkedInProfile: 'linkedin.com/in/pietervandijk',
    websiteURL: 'www.frieslandcampina.com',
    homogenizerTypeRequired: 'High-Pressure Homogenizer',
    applicationArea: 'Milk processing, yogurt production',
    budgetRange: 'Medium',
    installationType: 'Replacement',
    engagementWithSuppliers: 'High',
    preferredContactMethod: 'Phone',
    responseSpeed: 'Fast (1-2 weeks)',
  },
  {
    companyName: 'Dow Chemical Company',
    yearEstablished: '1897',
    headquarters: 'Midland, MI, USA',
    noOfEmployees: '~36,500',
    revenueTurnover: '$44.6B (2024)',
    keyContactPerson: 'Michael Torres',
    designationRole: 'Process Technology Director',
    emailAddress: 'michael.torres@dow.com',
    phoneWhatsApp: '+1 989 636 1000',
    linkedInProfile: 'linkedin.com/in/michaeltorres',
    websiteURL: 'www.dow.com',
    homogenizerTypeRequired: 'Inline Homogenizer (In-Process)',
    applicationArea: 'Chemical processing, emulsification',
    budgetRange: 'Premium',
    installationType: 'New installation',
    engagementWithSuppliers: 'Medium',
    preferredContactMethod: 'B2B Portal',
    responseSpeed: 'Slow (4+ weeks)',
  },
  {
    companyName: 'Genentech (Roche)',
    yearEstablished: '1976',
    headquarters: 'South San Francisco, USA',
    noOfEmployees: '~14,000',
    revenueTurnover: '$27.1B (2024)',
    keyContactPerson: 'Dr. Sarah Kim',
    designationRole: 'Senior Scientist, Bioprocess',
    emailAddress: 'sarah.kim@gene.com',
    phoneWhatsApp: '+1 650 225 1000',
    linkedInProfile: 'linkedin.com/in/sarahkim',
    websiteURL: 'www.gene.com',
    homogenizerTypeRequired: 'Cell Lysis Systems',
    applicationArea: 'Cell disruption, protein purification',
    budgetRange: 'Premium',
    installationType: 'Pilot-scale testing',
    engagementWithSuppliers: 'Low',
    preferredContactMethod: 'E Mail',
    responseSpeed: 'Slow (4+ weeks)',
  },
  {
    companyName: 'Procter & Gamble',
    yearEstablished: '1837',
    headquarters: 'Cincinnati, OH, USA',
    noOfEmployees: '~107,000',
    revenueTurnover: '$84.0B (2024)',
    keyContactPerson: 'Lisa Anderson',
    designationRole: 'Global Supply Chain Manager',
    emailAddress: 'anderson.l@pg.com',
    phoneWhatsApp: '+1 513 983 1100',
    linkedInProfile: 'linkedin.com/in/lisaanderson',
    websiteURL: 'www.pg.com',
    homogenizerTypeRequired: 'Rotor-Stator (Batch) Homogenizer',
    applicationArea: 'Cosmetics blending, suspension stabilization',
    budgetRange: 'Medium',
    installationType: 'Replacement',
    engagementWithSuppliers: 'High',
    preferredContactMethod: 'Phone',
    responseSpeed: 'Fast (1-2 weeks)',
  },
  {
    companyName: 'Sartorius AG',
    yearEstablished: '1870',
    headquarters: 'G\u00f6ttingen, Germany',
    noOfEmployees: '~14,600',
    revenueTurnover: '$2.4B (2024)',
    keyContactPerson: 'Dr. Thomas Schulz',
    designationRole: 'Product Manager, Bioprocessing',
    emailAddress: 'thomas.schulz@sartorius.com',
    phoneWhatsApp: '+49 551 308 0',
    linkedInProfile: 'linkedin.com/in/thomasschulz',
    websiteURL: 'www.sartorius.com',
    homogenizerTypeRequired: 'Bead Mill Homogenizer',
    applicationArea: 'Cell disruption, sample preparation',
    budgetRange: 'Medium',
    installationType: 'New installation',
    engagementWithSuppliers: 'Medium',
    preferredContactMethod: 'E Mail',
    responseSpeed: 'Medium (2-4 weeks)',
  },
  {
    companyName: 'Yili Group',
    yearEstablished: '1993',
    headquarters: 'Hohhot, China',
    noOfEmployees: '~60,000',
    revenueTurnover: '$17.6B (2024)',
    keyContactPerson: 'Wei Zhang',
    designationRole: 'Chief Equipment Engineer',
    emailAddress: 'wei.zhang@yili.com',
    phoneWhatsApp: '+86 471 353 1234',
    linkedInProfile: 'linkedin.com/in/weizhang',
    websiteURL: 'www.yili.com',
    homogenizerTypeRequired: 'High-Pressure Homogenizer',
    applicationArea: 'Milk processing, beverage emulsification',
    budgetRange: 'Medium',
    installationType: 'Capacity expansion',
    engagementWithSuppliers: 'High',
    preferredContactMethod: 'Phone',
    responseSpeed: 'Fast (1-2 weeks)',
  },
  {
    companyName: 'Lonza Group AG',
    yearEstablished: '1897',
    headquarters: 'Basel, Switzerland',
    noOfEmployees: '~18,000',
    revenueTurnover: '$6.7B (2024)',
    keyContactPerson: 'Dr. Anna Fischer',
    designationRole: 'VP, Manufacturing Technology',
    emailAddress: 'anna.fischer@lonza.com',
    phoneWhatsApp: '+41 61 316 8111',
    linkedInProfile: 'linkedin.com/in/annafischer',
    websiteURL: 'www.lonza.com',
    homogenizerTypeRequired: 'Cell Lysis Systems',
    applicationArea: 'Cell disruption, biotech processing',
    budgetRange: 'Premium',
    installationType: 'New installation',
    engagementWithSuppliers: 'Medium',
    preferredContactMethod: 'B2B Portal',
    responseSpeed: 'Medium (2-4 weeks)',
  },
  {
    companyName: 'Mengniu Dairy',
    yearEstablished: '1999',
    headquarters: 'Hohhot, China',
    noOfEmployees: '~45,000',
    revenueTurnover: '$13.4B (2024)',
    keyContactPerson: 'Li Jun',
    designationRole: 'Head of Production Technology',
    emailAddress: 'li.jun@mengniu.cn',
    phoneWhatsApp: '+86 471 529 8888',
    linkedInProfile: 'linkedin.com/in/lijun',
    websiteURL: 'www.mengniu.com.cn',
    homogenizerTypeRequired: 'High-Pressure Homogenizer',
    applicationArea: 'Dairy homogenization, UHT processing',
    budgetRange: 'Low',
    installationType: 'Capacity expansion',
    engagementWithSuppliers: 'High',
    preferredContactMethod: 'Phone',
    responseSpeed: 'Fast (1-2 weeks)',
  },
  {
    companyName: 'Evonik Industries',
    yearEstablished: '2007',
    headquarters: 'Essen, Germany',
    noOfEmployees: '~33,000',
    revenueTurnover: '$16.5B (2024)',
    keyContactPerson: 'Martin Braun',
    designationRole: 'Process Engineering Manager',
    emailAddress: 'martin.braun@evonik.com',
    phoneWhatsApp: '+49 201 177 01',
    linkedInProfile: 'linkedin.com/in/martinbraun',
    websiteURL: 'www.evonik.com',
    homogenizerTypeRequired: 'Inline Homogenizer (In-Process)',
    applicationArea: 'Chemical dispersion, nano-dispersion',
    budgetRange: 'Medium',
    installationType: 'Replacement',
    engagementWithSuppliers: 'Low',
    preferredContactMethod: 'E Mail',
    responseSpeed: 'Slow (4+ weeks)',
  },
]

// Column group definitions matching the images
const columnGroups = [
  {
    label: 'COMPANY INFORMATION',
    bgColor: 'bg-[#d4e6c5]',
    textColor: 'text-black',
    columns: [
      { key: 'companyName', label: 'Company Name', width: 'min-w-[140px]' },
      { key: 'yearEstablished', label: 'Year Established', width: 'min-w-[110px]' },
      { key: 'headquarters', label: 'Headquarters', width: 'min-w-[110px]' },
      { key: 'noOfEmployees', label: 'No. of Employees (est.)\n(if available)', width: 'min-w-[140px]' },
      { key: 'revenueTurnover', label: 'Revenue/Turnover\n(if available)', width: 'min-w-[130px]' },
    ]
  },
  {
    label: 'CONTACT DETAILS',
    bgColor: 'bg-[#b8cce4]',
    textColor: 'text-black',
    columns: [
      { key: 'keyContactPerson', label: 'Key Contact Person', width: 'min-w-[130px]' },
      { key: 'designationRole', label: 'Designation / Role', width: 'min-w-[120px]' },
      { key: 'emailAddress', label: 'Email Address (verified / generic)', width: 'min-w-[160px]' },
      { key: 'phoneWhatsApp', label: 'Phone / WhatsApp Number', width: 'min-w-[140px]' },
      { key: 'linkedInProfile', label: 'LinkedIn Profile', width: 'min-w-[120px]' },
      { key: 'websiteURL', label: 'Website URL', width: 'min-w-[110px]' },
    ]
  },
  {
    label: 'PRODUCT REQUIRED',
    bgColor: 'bg-[#daeef3]',
    textColor: 'text-black',
    columns: [
      { key: 'homogenizerTypeRequired', label: 'Homogenizer Type Required\n(High-Pressure Homogenizer,\nUltrasonic Homogenizer, etc.)', width: 'min-w-[180px]' },
      { key: 'applicationArea', label: 'Application Area\n(Milk processing, beverage\nemulsification, cell disruption,\netc.)', width: 'min-w-[180px]' },
      { key: 'budgetRange', label: 'Budget Range / Price\nSensitivity (Low / Medium /\nPremium)', width: 'min-w-[160px]' },
      { key: 'installationType', label: 'Installation Type Required\n(New installation /\nReplacement / Capacity\nexpansion / Pilot-scale testing)', width: 'min-w-[180px]' },
    ]
  },
  {
    label: 'CUSTOMER ENGAGEMENT LEVEL',
    bgColor: 'bg-[#ebf1de]',
    textColor: 'text-black',
    columns: [
      { key: 'engagementWithSuppliers', label: 'Engagement With\nSuppliers (Low,\nMedium, High)', width: 'min-w-[130px]' },
      { key: 'preferredContactMethod', label: 'Preferred Contact\nMethod (Phone, E\nMail, B2B, Others)', width: 'min-w-[140px]' },
      { key: 'responseSpeed', label: 'Response Speed (for\nprocurement)', width: 'min-w-[130px]' },
    ]
  },
]

interface CustomerIntelligenceTableViewProps {
  title?: string
  height?: number
}

export default function CustomerIntelligenceTableView({ title, height = 600 }: CustomerIntelligenceTableViewProps) {
  const [customers] = useState<CustomerRow[]>(sampleData)

  const handleExportCSV = () => {
    const allColumns = columnGroups.flatMap(g => g.columns)
    const headers = allColumns.map(c => c.label.replace(/\n/g, ' ')).join(',')
    const rows = customers.map(row =>
      allColumns.map(c => {
        const val = row[c.key as keyof CustomerRow]
        return `"${val}"`
      }).join(',')
    )
    const csv = [headers, ...rows].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'customer_intelligence.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-black">
          {title || 'Customer Intelligence Database'}
        </h2>
        <button
          onClick={handleExportCSV}
          className="flex items-center gap-2 px-3 py-1.5 text-sm bg-white border border-gray-300 rounded-md hover:bg-gray-50 text-black transition-colors"
        >
          <Download className="h-4 w-4" />
          Export CSV
        </button>
      </div>

      {/* Table */}
      <div className="border border-gray-300 rounded-lg overflow-hidden">
        <div className="overflow-x-auto" style={{ maxHeight: height }}>
          <table className="w-full border-collapse text-sm" style={{ borderSpacing: 0 }}>
            {/* Group Header Row */}
            <thead className="sticky top-0 z-20">
              <tr>
                {columnGroups.map((group) => (
                  <th
                    key={group.label}
                    colSpan={group.columns.length}
                    className={`${group.bgColor} ${group.textColor} px-3 py-2 text-center text-xs font-bold uppercase tracking-wide border-l border-r border-t border-gray-300 border-b-0`}
                  >
                    {group.label}
                  </th>
                ))}
              </tr>
              {/* Column Header Row */}
              <tr>
                {columnGroups.map((group) =>
                  group.columns.map((col) => (
                    <th
                      key={col.key}
                      className={`${group.bgColor} ${group.textColor} px-3 py-2 text-center text-xs font-semibold border-l border-r border-b border-gray-300 border-t-0 whitespace-pre-line ${col.width}`}
                    >
                      {col.label}
                    </th>
                  ))
                )}
              </tr>
            </thead>
            <tbody>
              {customers.map((row, idx) => (
                <tr
                  key={idx}
                  className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                >
                  {columnGroups.map((group) =>
                    group.columns.map((col) => (
                      <td
                        key={`${idx}-${col.key}`}
                        className="px-3 py-2.5 text-center text-sm text-black border border-gray-200"
                      >
                        {row[col.key as keyof CustomerRow]}
                      </td>
                    ))
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer info */}
      <div className="mt-3 text-xs text-gray-500">
        Showing {customers.length} customers. Data will be populated with actual customer records.
      </div>
    </div>
  )
}
