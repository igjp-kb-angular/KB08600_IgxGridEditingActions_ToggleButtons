import { Component } from '@angular/core';
import { DATA } from '../../data/nwindData';

@Component({
    selector: 'app-grid-add-row',
    styleUrls: [`grid-add-row-sample.component.scss`],
    templateUrl: 'grid-add-row-sample.component.html'
})
export class GridAddRowSampleComponent {
    public data: any[] = DATA;
    isEditRowEnabled = false;
    isDeleteRowEnabled = false;

    onEditRowChange(args: MouseEvent) {
        this.isEditRowEnabled = !this.isEditRowEnabled;
    }
    onDeleteRowChange(args: MouseEvent) {
        this.isDeleteRowEnabled = !this.isDeleteRowEnabled;
    }
}
