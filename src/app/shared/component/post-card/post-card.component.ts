import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Ipost } from '../../models/post';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';
import { config } from 'rxjs';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {
@Input()postArr!:Array<Ipost>

@Output() EmitRemove:EventEmitter<string>=new EventEmitter<string>();

@Output() EmiteditObj:EventEmitter<Ipost>=new EventEmitter<Ipost>();
  constructor(private _matdialog:MatDialog) { }

  ngOnInit(): void {

  }
  onRemove(id:string){
    let config=new MatDialogConfig();
    config.width='350px';
    config.disableClose=true;
    config.data='Are ypou sure?you want to remove it!!!'
     let confirm= this._matdialog.open(GetconfirmComponent,config);
     confirm.afterClosed().subscribe({
      next:data=>{
        if(data){
          this.EmitRemove.emit(id);
        }
      }
     })
  }

  onEdit(post:Ipost){
     this.EmiteditObj.emit(post);
  }
}
