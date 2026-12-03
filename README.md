# 🖥️ TechGallery — Tech Product Showcase

An interactive technology product gallery built with **Angular**. Browse a collection of tech products, explore their details, navigate between items, and view products in an enlarged image popup.

[View Repository](https://github.com/Amro-Fathi/TechGallery)

---

## ✨ Features

- **Product Showcase** — Browse a collection of 24 technology products.
- **Product Details** — View each product's name and description.
- **Previous / Next Navigation** — Move between products with continuous navigation.
- **Thumbnail Navigation** — Jump directly to any product.
- **Image Popup** — Open larger product images in an interactive popup.
- **Responsive Layout** — Built using Bootstrap and custom SCSS.
- **Dynamic Content** — Product information is managed through a TypeScript data array.

## 🛠️ Built With

| Technology | Purpose |
|---|---|
| Angular 22 | Frontend framework |
| TypeScript | Application logic |
| SCSS | Custom styling |
| Bootstrap 5 | Responsive layout |
| Vitest | Unit testing setup |

## 📸 Gallery Collection

The gallery features 24 technology products, including:

- Laptops and smartphones
- Wireless headphones and earbuds
- Gaming controllers, keyboards, and mice
- Graphics cards and gaming PCs
- Smart watches and tablets
- Cameras, microphones, and webcams
- Monitors, speakers, and storage devices
- VR headsets and smart-home accessories

Each product includes its own image, title, and description.

## 📁 Project Structure

```text
TechGallery/
├── public/
│   └── assets/
│       └── images/              # Product images (1.png – 24.png)
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   └── gallery/
│   │   │       ├── gallery.component.html
│   │   │       ├── gallery.component.scss
│   │   │       └── gallery.component.ts
│   │   ├── app.html
│   │   ├── app.ts
│   │   └── app.config.ts
│   ├── styles/
│   │   └── abstracts/
│   ├── index.html
│   ├── main.ts
│   └── styles.scss
├── angular.json
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm (project specifies npm 11.19.0)

Check your installed versions:

```bash
node --version
npm --version
```

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/Amro-Fathi/TechGallery.git
```

**2. Navigate to the project directory**

```bash
cd TechGallery
```

**3. Install dependencies**

```bash
npm install
```

### Run Locally

Start the Angular development server:

```bash
npm start
```

Open your browser at:

```text
http://localhost:4200
```

The application automatically reloads whenever you modify the source files.

## 🎮 How to Use

1. Browse the currently selected product and its description.
2. Use **Next** and **Prev** to navigate through the collection.
3. Click any thumbnail to select a specific product.
4. Click the main product image to open the enlarged popup.
5. Navigate between images using the popup arrows.
6. Close the popup using the close button or backdrop.

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm start` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run watch` | Builds and watches for changes |
| `npm test` | Runs unit tests |

## 🧠 What I Practiced

This project helped me strengthen my understanding of Angular and frontend development through:

- Building standalone Angular components.
- Rendering dynamic collections using Angular's `@for` control flow.
- Using property binding and event binding.
- Managing component state and user interactions.
- Implementing conditional rendering with `@if`.
- Building interactive image navigation.
- Organizing styles using component-level SCSS.
- Creating responsive layouts with Bootstrap.

## 👨‍💻 Author

**Amro Fathi**

- GitHub: [@Amro-Fathi](https://github.com/Amro-Fathi)
- Project: [TechGallery](https://github.com/Amro-Fathi/TechGallery)

---

<p align="center">
  Built with Angular 💙
</p>
