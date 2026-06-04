import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../models/todo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';
import { config } from 'rxjs';



@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
@Input() gettodoArr!:Array<Itodo>

@Output() EmitRemoveid:EventEmitter<string>=new EventEmitter<string>();

@Output() EmitEdit:EventEmitter<Itodo>=new EventEmitter<Itodo>();
  constructor(private _matdialog:MatDialog) { }

  ngOnInit(): void {
   console.log(this.gettodoArr);
  }

  trackbyFun(index:number,todo:Itodo){
    return todo.id;

  }
  onRemove(id:string){
    let config=new MatDialogConfig();
    config.width='350px';
    config.disableClose=true;
    config.data='Are you sure?you want remove it!!!'
    let confirm=this._matdialog.open(GetconfirmComponent,config);
    confirm.afterClosed().subscribe({
      next:data=>{
        if(data){
          this.EmitRemoveid.emit(data);
        }
      }
    })
  }

  onEdit(todo:Itodo){
    this.EmitEdit.emit(todo);
  }
}
