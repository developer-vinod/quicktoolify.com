'use client'

import { useState } from 'react'

const DATA = {
  US: {
    streets: ['Main St','Oak Ave','Maple Dr','Cedar Ln','Pine Rd','Elm St','Washington Blvd','Park Ave','Lake Dr','River Rd','Highland Ave','Sunset Blvd','Valley Rd','Forest Dr','Hill St'],
    cities: [['New York','NY','100'],['Los Angeles','CA','900'],['Chicago','IL','606'],['Houston','TX','770'],['Phoenix','AZ','850'],['Philadelphia','PA','191'],['San Antonio','TX','782'],['San Diego','CA','921'],['Dallas','TX','752'],['San Jose','CA','951']],
    country: 'United States',
  },
  UK: {
    streets: ['High St','Church Rd','Victoria Rd','Park Ln','Station Rd','Manor Rd','Green Lane','Elm Ave','King St','Queen St','Mill Rd','North St','South St','East Rd','West Ave'],
    cities: [['London','England','EC1'],['Manchester','England','M1'],['Birmingham','England','B1'],['Leeds','England','LS1'],['Glasgow','Scotland','G1'],['Sheffield','England','S1'],['Bradford','England','BD1'],['Liverpool','England','L1'],['Edinburgh','Scotland','EH1'],['Bristol','England','BS1']],
    country: 'United Kingdom',
  },
  CA: {
    streets: ['Maple Ave','Oak St','Pine Cres','Cedar Dr','Birch Rd','Elm Way','Spruce St','Willow Ave','Aspen Blvd','Fir Dr','Larch St','Poplar Ave','Beech Rd','Alder Cres','Walnut Dr'],
    cities: [['Toronto','ON','M5'],['Vancouver','BC','V6'],['Montreal','QC','H2'],['Calgary','AB','T2'],['Edmonton','AB','T5'],['Ottawa','ON','K1'],['Winnipeg','MB','R2'],['Quebec City','QC','G1'],['Hamilton','ON','L8'],['Kitchener','ON','N2']],
    country: 'Canada',
  },
  AU: {
    streets: ['George St','King St','Queen St','Market St','Collins St','Bourke St','Flinders Ln','Elizabeth St','Swanston St','Spencer St','William St','Russell St','Exhibition St','Spring St','Lonsdale St'],
    cities: [['Sydney','NSW','2000'],['Melbourne','VIC','3000'],['Brisbane','QLD','4000'],['Perth','WA','6000'],['Adelaide','SA','5000'],['Gold Coast','QLD','4217'],['Canberra','ACT','2600'],['Newcastle','NSW','2300'],['Wollongong','NSW','2500'],['Hobart','TAS','7000']],
    country: 'Australia',
  },
}

type Country = keyof typeof DATA

interface Address { number: number; street: string; city: string; state: string; zip: string; country: string }

function gen(country: Country): Address {
  const d = DATA[country]
  const street = d.streets[Math.floor(Math.random() * d.streets.length)]
  const cityData = d.cities[Math.floor(Math.random() * d.cities.length)]
  const num = Math.floor(Math.random() * 9900) + 1
  const zipSuffix = String(Math.floor(Math.random() * 9000) + 1000)
  return { number: num, street, city: cityData[0], state: cityData[1], zip: `${cityData[2]}${zipSuffix.slice(0, 3)}`, country: d.country }
}

function formatAddress(a: Address) {
  return `${a.number} ${a.street}, ${a.city}, ${a.state} ${a.zip}, ${a.country}`
}

export default function RandomAddressClient() {
  const [country, setCountry] = useState<Country>('US')
  const [qty, setQty] = useState(5)
  const [addresses, setAddresses] = useState<Address[]>([])
  const [copied, setCopied] = useState<string | null>(null)

  const generate = () => setAddresses(Array.from({ length: qty }, () => gen(country)))

  const copy = (val: string, key: string) => {
    navigator.clipboard.writeText(val)
    setCopied(key)
    setTimeout(() => setCopied(null), 1500)
  }

  const copyAll = () => {
    copy(addresses.map(a => formatAddress(a)).join('\n'), 'all')
  }

  const copyJson = () => {
    copy(JSON.stringify(addresses, null, 2), 'json')
  }

  return (
    <div className="my-6 space-y-5">
      {/* Controls */}
      <div className="flex flex-wrap gap-4 items-end">
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">Country</label>
          <select value={country} onChange={e => setCountry(e.target.value as Country)}
            className="border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 bg-white">
            <option value="US">🇺🇸 United States</option>
            <option value="UK">🇬🇧 United Kingdom</option>
            <option value="CA">🇨🇦 Canada</option>
            <option value="AU">🇦🇺 Australia</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">Quantity: {qty}</label>
          <input type="range" min={1} max={50} value={qty} onChange={e => setQty(Number(e.target.value))} className="w-32 accent-sky-600" />
        </div>
        <button onClick={generate}
          className="bg-sky-600 hover:bg-sky-700 text-white px-6 py-2.5 rounded-xl font-semibold transition-colors">
          Generate Addresses
        </button>
      </div>

      {/* Results */}
      {addresses.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <p className="text-sm font-medium text-gray-700">{addresses.length} addresses generated</p>
            <div className="flex gap-2">
              <button onClick={copyAll} className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-1.5 rounded-lg transition-colors">
                {copied === 'all' ? '✓ Copied' : 'Copy All'}
              </button>
              <button onClick={copyJson} className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-1.5 rounded-lg transition-colors">
                {copied === 'json' ? '✓ Copied' : 'Copy JSON'}
              </button>
            </div>
          </div>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {addresses.map((a, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-xl p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-gray-800">{a.number} {a.street}</p>
                    <p className="text-sm text-gray-600">{a.city}, {a.state} {a.zip}</p>
                    <p className="text-sm text-gray-500">{a.country}</p>
                  </div>
                  <button onClick={() => copy(formatAddress(a), `addr-${i}`)}
                    className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 px-3 py-1.5 rounded-lg shrink-0 transition-colors whitespace-nowrap">
                    {copied === `addr-${i}` ? '✓ Copied' : 'Copy'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
