import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Istudent } from '../../models/student';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';
import { config } from 'rxjs';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {
@Input() stdArr!:Array<Istudent>

@Output() EmitRemoveId:EventEmitter<string>=new EventEmitter<string>();

@Output() EmitEdit:EventEmitter<Istudent>=new EventEmitter<Istudent>()
  constructor(private _matdialog:MatDialog) { }

  trackByfun(index:number,student:Istudent){
    return student.stdid;
  }

  ngOnInit(): void {
  }
  onRemove(id:string){
    let config=new MatDialogConfig();
    config.width='450px';
    config.disableClose=true;
    config.data='Are you Sure?you Want to remove it!!!'
     let confirm= this._matdialog.open(GetconfirmComponent,config);
     confirm.afterClosed().subscribe({
      next:data=>{
        if(data){
          this.EmitRemoveId.emit(id);
        }
      }
     })
  }

  Onedit(student:Istudent){
    this.EmitEdit.emit(student)
  }
}
