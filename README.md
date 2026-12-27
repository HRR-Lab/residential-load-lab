# Six-storey load explorer

**[Run the simulation](https://hrr-lab.github.io/residential-load-lab.html)** · [Portfolio](https://hrr-lab.github.io/#work) · [GitHub profile](https://github.com/HRR-Lab)

Explore how cooling use and the number of flats affect electricity demand throughout a sample day.

This educational simulation accompanies the six-storey residential drafting project by Hasan Rayhan Rabbe and teammates. It uses synthetic schedules. No actual building measurements, CAD plans or original load schedules are included.

## Energy accounting

| Load | Assumed level | Hourly adjustment |
| --- | --- | --- |
| Lighting | 0.3 kW per flat | Lighting profile |
| Cooling | 1.5 kW per flat | Cooling profile × slider fraction |
| Other appliances | 1.2 kW per flat | Appliance profile |
| Shared loads | 1.2 kW at night, 0.4 kW by day | Day runs from 06:00 to 18:00 |

Hourly demand equals six times flats per floor times the adjusted per-flat load, plus the shared demand. Summing the 24 one-hour intervals yields daily energy. The earliest maximum is highlighted.

With two flats per floor and 80% cooling, the sample peaks at 30.72 kW at 20:00 and totals 370.56 kWh. The chart scales to the connected load for the selected flat count. Load factor is daily energy divided by 24 times peak demand.

Tests sweep 126 settings and compare hourly totals with independently aggregated category energy. This model omits phase allocation, power factor, protection, cable sizing and code compliance. Do not use it as a construction design.

## Run and test locally

Download the repository and open `index.html` beside `model.js` in a browser. Change the controls and use Reset to restore the example. No package installation is needed.

Run `node test.cjs` from this directory with Node.js 18 or newer. A failed assertion exits with a nonzero status.

## Files and provenance

- `model.js` contains the calculation logic shared by the browser and tests.
- `index.html` renders the interactive diagram.
- `test.cjs` checks the model using Node’s built-in assertions.

This is an AI-assisted educational reconstruction based on the published project description. The hosted copy embeds the same JavaScript so it can run as a single page.

## Inspect the data

Use **Download CSV** to export 24 hourly readings with a breakdown by load category. The browser generates the file locally.
