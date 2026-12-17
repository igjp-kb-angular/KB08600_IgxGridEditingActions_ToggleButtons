import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IgxActionStripComponent } from '@infragistics/igniteui-angular/action-strip';
import { IgxColumnComponent, IgxGridEditingActionsComponent } from '@infragistics/igniteui-angular/grids/core';
import { IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';
import { DATA } from '../data/nwindData';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxGridComponent, IgxColumnComponent, IgxActionStripComponent, IgxGridEditingActionsComponent],
})
export class Home {
  protected readonly data = signal(DATA);
  protected readonly isEditRowEnabled = signal(false);
  protected readonly isDeleteRowEnabled = signal(false);

  protected toggleEditRow(): void {
    this.isEditRowEnabled.update((value) => !value);
  }

  protected toggleDeleteRow(): void {
    this.isDeleteRowEnabled.update((value) => !value);
  }
}
