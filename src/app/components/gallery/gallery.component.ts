import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-gallery',
  styleUrl: './gallery.component.scss',
  templateUrl: './gallery.component.html',
})
export class GalleryComponent {
  products = [
    { img: '1.png', title: 'Pro Laptop', desc: 'High-performance laptop with a sharp display and all-day battery life.' },
    { img: '2.png', title: 'Wireless Headphones', desc: 'Active noise cancelling with deep bass and RGB ring lighting.' },
    { img: '3.png', title: 'Game Controller', desc: 'Low-latency wireless controller with adaptive triggers and haptic feedback.' },
    { img: '4.png', title: 'Smartphone', desc: 'Flagship phone with a triple camera system and an OLED display.' },
    { img: '5.png', title: 'Smart Watch', desc: 'Tracks heart rate, sleep and workouts, with notifications on your wrist.' },
    { img: '6.png', title: 'Mechanical Keyboard', desc: 'Compact tenkeyless board with hot-swap switches and per-key RGB.' },
    { img: '7.png', title: 'Gaming Mouse', desc: 'Lightweight wireless mouse with a 25K DPI sensor and 60h battery.' },
    { img: '8.png', title: 'Graphics Card', desc: 'Triple-fan GPU built for 4K gaming and ray tracing.' },
    { img: '9.png', title: 'Mirrorless Camera', desc: 'Full-frame sensor with fast autofocus and 4K video recording.' },
    { img: '10.png', title: 'VR Headset', desc: 'Standalone virtual reality headset with sharp lenses and no cables.' },
    { img: '11.png', title: 'Tablet + Pen', desc: 'Large tablet with stylus support for notes, drawing and design.' },
    { img: '12.png', title: 'Wireless Earbuds', desc: 'Compact earbuds with spatial audio and a wireless charging case.' },
    { img: '13.png', title: 'Bluetooth Speaker', desc: 'Waterproof portable speaker with powerful sound and 20h playtime.' },
    { img: '14.png', title: 'Gaming PC', desc: 'Tempered glass tower with liquid cooling and RGB fans.' },
    { img: '15.png', title: 'Curved Monitor', desc: 'Ultrawide curved display with a 165Hz refresh rate for smooth gameplay.' },
    { img: '16.png', title: 'USB Microphone', desc: 'Studio-quality condenser mic for streaming and podcasts.' },
    { img: '17.png', title: 'Gaming Chair', desc: 'Ergonomic chair with lumbar support and fully adjustable armrests.' },
    { img: '18.png', title: 'Webcam', desc: 'Full HD webcam with auto light correction for calls and streams.' },
    { img: '19.png', title: 'Portable SSD', desc: 'Pocket-sized drive with transfer speeds up to 1000 MB/s.' },
    { img: '20.png', title: 'Action Camera', desc: 'Rugged waterproof camera with stabilized 5K video.' },
    { img: '21.png', title: 'Desktop Speakers', desc: 'Powered studio monitors with clear highs and tight bass.' },
    { img: '22.png', title: 'Stream Deck', desc: 'Customizable LCD keys to control your stream, apps and shortcuts.' },
    { img: '23.png', title: 'Wireless Charger', desc: 'Fast Qi charging pad for phones and earbuds.' },
    { img: '24.png', title: 'Smart Speaker', desc: 'Voice-controlled speaker to run your smart home and play music.' },
  ];
  current = 0;
  open = false;
  active = this.products[0]; 
  select(i: number) {
    if (i === this.current) {
      this.open = true; 
    } else {
      this.show(i);
    }
  }

  closePopup() {
    this.open = false;
  }
  openPopup() {
    this.open = true;
  }

  next() {
    let next = this.current + 1;

if (next >= this.products.length) {
    next = 0;
}

this.show(next);
  }

  prev() {
    let prev = this.current - 1;

if (prev < 0) {
    prev = this.products.length - 1;
}

this.show(prev);
  }


  show(i: number) {
    this.current = i;
    this.active = this.products[i];
  }
  stopPropagation(e:Event){
    e.stopPropagation();
  }
}