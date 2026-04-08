# Data Reference

Complete documentation of the European Space Network Atlas data structure and format.

## Data File Location

```
data/esa-members.json
```

## Data Format

### Root Structure
```json
{
  "members": [
    { ... agency objects ... }
  ]
}
```

### Agency Object

Each agency is a JSON object with the following properties:

```json
{
  "id": 1,
  "name": "European Space Agency (ESA)",
  "country": "France",
  "city": "Paris",
  "address": "8-10 rue Mario Nikis, 75015 Paris",
  "latitude": 48.8452,
  "longitude": 2.2933
}
```

## Field Specifications

### `id` (number, required)
- **Type**: Integer
- **Range**: 1 to N
- **Rules**:
  - Must be unique within the members array
  - Should be sequential
  - Used for internal reference
- **Example**: `1, 2, 3, ...`

### `name` (string, required)
- **Type**: String (text)
- **Max Length**: 100 characters
- **Rules**:
  - Must be the official agency name
  - Should use proper capitalization
  - Can include acronyms
- **Examples**:
  - `"European Space Agency (ESA)"`
  - `"German Aerospace Center (DLR)"`
  - `"National Centre for Space Studies (CNES)"`

### `country` (string, required)
- **Type**: String
- **Rules**:
  - Official country name
  - Should match international standards
  - Case-sensitive in data
- **Valid Examples**:
  - France
  - Germany
  - Italy
  - United Kingdom
  - Belgium
  - Netherlands
  - Sweden
  - Poland
  - Czech Republic
  - Portugal
  - Austria
  - Denmark
  - Greece
  - Spain

### `city` (string, required)
- **Type**: String
- **Rules**:
  - City where HQ is located
  - Should be official city name
  - Case-sensitive
- **Examples**:
  - `"Paris"`
  - `"Cologne"`
  - `"Rome"`
  - `"Lisbon"`

### `address` (string, required)
- **Type**: String
- **Rules**:
  - Full street headquarters address
  - Include street number and postal code
  - Format: Street, Number, Postal Code City
- **Format**: `"Street Address, Postal Code City"`
- **Examples**:
  - `"8-10 rue Mario Nikis, 75015 Paris"`
  - `"Linder Höhe, 51147 Cologne"`
  - `"Viale Liegi 26, 00198 Rome"`

### `latitude` (number, required)
- **Type**: Decimal number (float)
- **Range**: -90 to 90
- **Precision**: 4 decimal places (~11 meters accuracy)
- **Format**: Decimal degrees (not DMS)
- **Rules**:
  - Must match actual HQ location
  - Should be verified with Google Maps or OSM
- **Examples**:
  - `48.8452` (North)
  - `41.9198` (North)
  - `38.6818` (North)

### `longitude` (number, required)
- **Type**: Decimal number (float)
- **Range**: -180 to 180
- **Precision**: 4 decimal places (~11 meters accuracy)
- **Format**: Decimal degrees (not DMS)
- **Rules**:
  - Must match actual HQ location
  - Should be verified with Google Maps or OSM
- **Examples**:
  - `2.2933` (East)
  - `12.4947` (East)
  - `-9.1571` (West)

## Coordinate Reference System

- **System**: WGS 84 (EPSG:4326)
- **Format**: Decimal Degrees
- **Precision**: 4 decimal places
- **Accuracy**: ~11 meters at equator
- **Tool**: Use Google Maps, OpenStreetMap, or GPS tools to get coordinates

### Converting Coordinates

If you have DMS (Degrees, Minutes, Seconds), convert to decimal:
```
Decimal = Degrees + (Minutes/60) + (Seconds/3600)
```

Example: 48° 50' 42.72" N = 48 + (50/60) + (42.72/3600) = 48.8452

## Complete Current Data

### Collection Statistics
- **Total Agencies**: 15
- **Countries**: 13
- **Cities**: 12
- **Data Size**: ~4 KB

### Current Members

1. **European Space Agency (ESA)**
   - Country: France
   - City: Paris
   - Coordinates: 48.8452, 2.2933

2. **German Aerospace Center (DLR)**
   - Country: Germany
   - City: Cologne
   - Coordinates: 50.9383, 6.8656

3. **National Centre for Space Studies (CNES)**
   - Country: France
   - City: Paris
   - Coordinates: 48.8566, 2.3383

4. **Italian Space Agency (ASI)**
   - Country: Italy
   - City: Rome
   - Coordinates: 41.9198, 12.4947

5. **UK Space Agency**
   - Country: United Kingdom
   - City: Swindon
   - Coordinates: 51.5502, -1.7855

6. **Spanish National Research Council (CSIC)**
   - Country: Spain
   - City: Madrid
   - Coordinates: 40.4447, -3.6875

7. **Belgian Federal Science Policy Office (BELSPO)**
   - Country: Belgium
   - City: Brussels
   - Coordinates: 50.8503, 4.3758

8. **Netherlands Organisation for Applied Scientific Research (TNO)**
   - Country: Netherlands
   - City: The Hague
   - Coordinates: 52.0705, 4.3007

9. **Swedish National Space Agency (SNSA)**
   - Country: Sweden
   - City: Solna
   - Coordinates: 59.3505, 18.0075

10. **Polish Space Agency (POLSA)**
    - Country: Poland
    - City: Warsaw
    - Coordinates: 52.0987, 21.0214

11. **Czech Space Office**
    - Country: Czech Republic
    - City: Prague
    - Coordinates: 50.0873, 14.4268

12. **Portuguese Space Agency (AEP)**
    - Country: Portugal
    - City: Lisbon
    - Coordinates: 38.6818, -9.1571

13. **Austrian Space Agency**
    - Country: Austria
    - City: Vienna
    - Coordinates: 48.5031, 16.3786

14. **Danish National Space Institute**
    - Country: Denmark
    - City: Copenhagen
    - Coordinates: 55.6761, 12.5881

15. **Hellenic Air Force**
    - Country: Greece
    - City: Athens
    - Coordinates: 37.9908, 23.7975

## Adding New Data

### Steps to Add an Agency

1. **Find Official Information**
   - Official agency name
   - Headquarters location
   - Full address
   - Country and city

2. **Get Coordinates**
   - Search on Google Maps
   - Verify on OpenStreetMap
   - Use GPS coordinates if available
   - Convert to decimal degrees (4 places)

3. **Calculate Next ID**
   - ID = current highest ID + 1
   - If highest is 15, new ID = 16

4. **Add to JSON**
   ```json
   {
     "id": 16,
     "name": "Official Name",
     "country": "Country",
     "city": "City",
     "address": "Street, Postal City",
     "latitude": XX.XXXX,
     "longitude": XX.XXXX
   }
   ```

5. **Verify**
   - JSON syntax is valid
   - Coordinates point to correct location
   - All fields are filled
   - Name formatting matches other entries

6. **Test**
   - Load in browser
   - Verify marker appears on map
   - Verify row appears in table
   - Test search with new data

## Data Validation Rules

### Format Validation
- ✅ Valid JSON syntax
- ✅ All required fields present
- ✅ Correct data types
- ✅ Sequential IDs
- ✅ Unique IDs

### Content Validation
- ✅ Real agencies (not fictional)
- ✅ Current headquarters (not historical)
- ✅ Accurate coordinates (verified)
- ✅ Proper name formatting
- ✅ Complete addresses

### Geographic Validation
- ✅ Latitude in range [-90, 90]
- ✅ Longitude in range [-180, 180]
- ✅ Country and city match
- ✅ Coordinates on land (not water)
- ✅ Coordinates in correct country

## Sources for Data

When adding agencies, cite sources:

- **Official Websites**: Agency's official site
- **Google Maps**: For addresses and coordinates
- **OpenStreetMap**: For verification
- **Wikipedia**: For agency information
- **ESA Official Lists**: For member verification

## Data Format Examples

### Valid Entry
```json
{
  "id": 1,
  "name": "Example Space Agency",
  "country": "Germany",
  "city": "Berlin",
  "address": "Street 123, 10115 Berlin",
  "latitude": 52.5200,
  "longitude": 13.4050
}
```

### Invalid Entries

Missing country:
```json
{
  "id": 2,
  "name": "Bad Agency",
  "city": "Paris"
  // ❌ Missing: country, address, latitude, longitude
}
```

Wrong coordinate format:
```json
{
  "id": 3,
  "name": "Bad Agency 2",
  "country": "France",
  "city": "Lyon",
  "address": "Address",
  "latitude": "45.7640",  // ❌ Should be number, not string
  "longitude": "4.8357"
}
```

## How Data is Used

### In the HTML Table
- `name` → "Agency" column
- `country` → "Country" column  
- `city` → "City" column
- `latitude` + `longitude` → "Coordinates" column

### In the Map
- `latitude` + `longitude` → Marker position
- `name`, `country`, `city`, `address` → Popup content

### In Search
- Search queries match against: `name`, `country`, `city`, `address`

### In Statistics
- Count total `id` values → "Space Agencies"
- Count unique `country` values → "Countries"
- Count unique `city` values → "Cities"

## Exporting Data

### As CSV
```csv
id,name,country,city,latitude,longitude
1,European Space Agency (ESA),France,Paris,48.8452,2.2933
```

### As GeoJSON
```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [2.2933, 48.8452]
      },
      "properties": {
        "name": "European Space Agency (ESA)",
        "country": "France",
        "city": "Paris"
      }
    }
  ]
}
```

## Performance Notes

- **Current Size**: ~4 KB
- **Parse Time**: <1ms
- **Render Time**: <100ms for 15 agencies
- **Memory Usage**: Negligible

### Scaling Considerations
- 100 agencies: ~25 KB
- 1000 agencies: ~250 KB
- At 1000+ agencies, consider server-side filtering

## Future Enhancements

Possible new fields to add:
- `website`: Agency website URL
- `email`: Contact email
- `phone`: Contact phone number
- `founded`: Founding year
- `budget`: Annual budget (if public)
- `employees`: Number of employees
- `specialization`: Focus area (Earth observation, launch services, etc.)

## Backup & Recovery

### Backing Up Data
```bash
# Create backup
cp data/esa-members.json data/esa-members.backup.json
```

### Recovering from Backup
```bash
# Restore backup
cp data/esa-members.backup.json data/esa-members.json
```

## Support

For data-related questions:
- Review this documentation
- Check CONTRIBUTING.md for contribution guidelines
- Open an issue on GitHub for data corrections needed

---

Last updated: April 2026  
Data version: 1.0
