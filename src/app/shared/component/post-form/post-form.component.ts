import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Ipost } from '../../models/post';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit,OnChanges {
IsIneditmode:boolean=false;
@ViewChild('postForm')postForm!:NgForm
@Output() EmitAddpost:EventEmitter<Ipost>=new EventEmitter<Ipost>();

@Output() EmitUpdate:EventEmitter<Ipost>=new EventEmitter<Ipost>();

@Input() EditObj!:Ipost;
  constructor() { }
  ngOnChanges(changes: SimpleChanges): void {
    if(changes['EditObj'].currentValue){
      this.IsIneditmode=true;
      this.postForm.form.patchValue(this.EditObj)
    }
  }

  ngOnInit(): void {
  }

  onPostAdd(){
    if(this.postForm.valid){
      let newObj:Ipost={
        ...this.postForm.value,
        id:Date.now().toString()
      }
      this.postForm.reset();
      this.EmitAddpost.emit(newObj);
    }
  }

  onUpdate(){
    if(this.postForm.valid){
      let updated_obj:Ipost={
        ...this.postForm.value,
        id:this.EditObj.id
      }
      this.postForm.reset();
      this.IsIneditmode=false;
      this.EmitUpdate.emit(updated_obj);
    }
  }
}
