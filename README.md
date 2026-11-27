# Wire & Powder Inventory Dashboard

A live stock monitoring dashboard synced directly with Google Sheets (`Dashboard` tab) for tracking wire, reject wire, powder, other-warehouse stock, accessories, and samples in real time.

## Features

- **Live Google Sheets Sync**: Automatically fetches updated stock levels every 5 seconds via Google Visualization JSONP (`gviz/tq`).
- **12 Tracked Inventory Items**:
  - Light Wire (`720mm`), Hard Wire (`930mm`)
  - Reject Light Wire (`RJ720mm`), Reject Hard Wire (`RJ930mm`)
  - White Powder (`Powder Wht`), Pink Powder (`Powder Pk`)
  - Other Warehouse Light (`Owh720mm`), Other Warehouse Hard (`Owh930mm`)
  - Spiral Bone Wire (`SBWire`), Head Cap (`Head Cap`)
  - Sample Light Wire (`Sample Light`), Sample Hard Wire (`Sample Hard`)
- **Grand Total Summaries**: Automatically calculates Total Light Wire (`720mm + RJ720mm + Owh720mm`) and Total Hard Wire (`930mm + RJ930mm + Owh930mm`), excluding samples.
- **Filtering, Search & Grid/Table Views**: Filter by category, search by item name or code, or switch between card grid and high-density table views.
- **Quick Links**: Direct access to the Google Form for submitting stock updates and the connected Google Sheet.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Push to GitHub

1. Create a new empty repository on [GitHub](https://github.com/new) (e.g., `wire-powder-inventory-dashboard`).
2. Run the following commands inside this project folder:

```bash
git remote add origin https://github.com/<YOUR_USERNAME>/<YOUR_REPO>.git
git branch -M main
git push -u origin main
```

## Automatic Deployment to GitHub Pages

This repository includes `.github/workflows/deploy.yml` for automatic deployment:

1. Push the repository to GitHub.
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` will automatically build and publish your live dashboard URL.
