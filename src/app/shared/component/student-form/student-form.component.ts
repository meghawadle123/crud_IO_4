import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istudent } from '../../models/student';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit,OnChanges {
isInEDitMode:boolean=false;

@Output() EmitAdd:EventEmitter<Istudent>=new EventEmitter<Istudent>();

@Output() EmitUpdate:EventEmitter<Istudent>=new EventEmitter<Istudent>();

@Input() EditObj!:Istudent
@ViewChild('stdForm')stdForm!:NgForm
  constructor() { }
 
  ngOnInit(): void {
  }

  onStdAdd(){
    if(this.stdForm.valid){
      let newObj:Istudent={
        ...this.stdForm.value,
      stdid:Date.now().toString()
      }
      this.stdForm.reset();
      this.EmitAdd.emit(newObj);
    }
  }

   ngOnChanges(changes: SimpleChanges): void {
   if(changes['EditObj'].currentValue){
    this.isInEDitMode=true;
    this.stdForm.form.patchValue(this.EditObj);
   }
  }

  onupdate(){
    if(this.stdForm.valid){
      let updated_obj:Istudent={
        ...this.stdForm.value,
        stdid:this.EditObj.stdid
      }
      this.isInEDitMode=false;
      this.stdForm.reset();
      this.EmitUpdate.emit(updated_obj);
    }
  }
}
