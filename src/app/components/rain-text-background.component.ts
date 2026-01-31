import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface RainingChar {
  id: string;
  char: string;
  left: number;
  delay: number;
  duration: number;
  opacity: number;
}

@Component({
  selector: 'app-rain-text-background',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="rain-container">
        <div
          *ngFor="let char of rainingChars"
          class="rain-char"
          [style.left.%]="char.left"
          [style.--delay]="char.delay + 's'"
          [style.--duration]="char.duration + 's'"
          [style.--opacity]="char.opacity"
        >
          {{ char.char }}
        </div>
      </div>
    </div>
  `,
  styles: [`
    .rain-container {
      position: absolute;
      inset: 0;
      overflow: hidden;
    }

    .rain-char {
      position: absolute;
      font-family: 'Courier New', monospace;
      font-weight: 700;
      font-size: 1.25rem;
      color: rgba(22, 160, 133, var(--opacity, 0.2));
      text-shadow:
        0 0 5px rgba(22, 160, 133, 0.3),
        0 0 10px rgba(52, 152, 219, 0.2);
      white-space: nowrap;
      animation: rain linear var(--duration) var(--delay) infinite;
      top: -20px;
    }

    @keyframes rain {
      0% {
        transform: translateY(-100vh) rotateZ(0deg) scaleY(1);
        opacity: 0;
      }
      10% {
        opacity: var(--opacity, 0.2);
      }
      90% {
        opacity: var(--opacity, 0.2);
      }
      100% {
        transform: translateY(100vh) rotateZ(360deg) scaleY(1);
        opacity: 0;
      }
    }

    /* Light theme text colors with subtle shadow */
    .rain-char {
      filter: drop-shadow(0 0 4px rgba(22, 160, 133, 0.3));
      letter-spacing: 2px;
    }
  `],
})
export class RainTextBackgroundComponent implements OnInit {
  rainingChars: RainingChar[] = [];

  ngOnInit() {
    this.generateRainingCharacters();
  }

  generateRainingCharacters() {
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const count = 50; // Number of falling characters (increased)

    this.rainingChars = Array.from({ length: count }).map((_, i) => {
      const char = chars[Math.floor(Math.random() * chars.length)];
      const left = Math.random() * 100;
      const delay = Math.random() * 8; // Increased delay variation
      const duration = 6 + Math.random() * 8; // 6-14 seconds
      const opacity = 0.15 + Math.random() * 0.35; // 0.15-0.5 opacity (increased from 0.1-0.5)

      return {
        id: `char-${i}`,
        char,
        left,
        delay,
        duration,
        opacity,
      };
    });
  }
}
