import { Component, inject, signal } from '@angular/core';
import { ButtonComponent } from '../../components/common/button/button.component';
import { MODAL_DATA } from '../../components/common/modal-generic/modal-generic.component';
import { SettingsService } from '../../services/settings/settings.service';
import { SoundboardService } from '../../services/soundboard/soundboard.service';
import { TallyCounterStore } from '../../stores/tally-counter-store/tally-counter.store';

@Component({
  selector: 'app-tally-counter-page',
  templateUrl: './tally-counter-page.component.html',
  styleUrls: ['./tally-counter-page.component.scss'],
  standalone: true,
  imports: [ButtonComponent],
})
export class TallyCounterPageComponent {
  private readonly modalData = inject(MODAL_DATA);
  readonly settingsService = inject(SettingsService);
  private readonly soundboardService = inject(SoundboardService);
  private readonly tallyCounterStore = inject(TallyCounterStore);

  readonly value = this.tallyCounterStore.value;

  readonly bump = signal(false);

  close() {
    this.modalData.overlayRef.dispose();
  }

  private triggerBump() {
    this.bump.set(false);
    requestAnimationFrame(() => this.bump.set(true));
  }

  increment() {
    this.soundboardService.counterAdd();
    this.tallyCounterStore.increment();
    this.triggerBump();
  }

  decrement() {
    if (this.value() === 0) {
      return;
    }
    this.soundboardService.counterRemove();
    this.tallyCounterStore.decrement();
    this.triggerBump();
  }

  reset() {
    if (this.value() === 0) {
      return;
    }
    this.soundboardService.confirmationSound();
    this.tallyCounterStore.reset();
    this.triggerBump();
  }
}
