import { Component, OnInit } from '@angular/core';
import { IonRouterOutlet } from '@ionic/angular/standalone';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';
import { Capacitor } from '@capacitor/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [IonRouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'SpaZen';

  async ngOnInit() {
    if (Capacitor.isNativePlatform()) {
      await this.initializeApp();
    }
  }

  private async initializeApp() {
    try {
      // Configurar status bar
      await StatusBar.setStyle({ style: Style.Light });
      await StatusBar.setBackgroundColor({ color: '#6366f1' });
      
      // Ocultar splash screen
      await SplashScreen.hide();
    } catch (error) {
      console.error('Error initializing app:', error);
    }
  }
}
