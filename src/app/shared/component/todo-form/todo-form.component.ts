import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Itodo } from '../../models/todo';
import { NgForm } from '@angular/forms';
import { TodoService } from '../../service/todo.service';


@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit ,OnChanges{

IsIneditmode:boolean=false;
@ViewChild('todoForm')todoForm!:NgForm;
@Output() EmitAddTodo:EventEmitter<Itodo>=new EventEmitter<Itodo>();

@Output() EmitUpdate:EventEmitter<Itodo>=new EventEmitter<Itodo>();
@Input() EditObj!:Itodo
  constructor(private _matsnackbar:TodoService) { }
 

  ngOnInit(): void {

  }

  onTodoAdd(){
    let new_obj:Itodo={
        ...this.todoForm.value,
        id:Date.now().toString()
    }
    this.todoForm.reset();
    this.EmitAddTodo.emit(new_obj);
    this._matsnackbar.openSnackbar('the todo is Added succesfully');
  }
 
   ngOnChanges(changes: SimpleChanges): void {
    if(changes['EditObj'].currentValue){
      this.IsIneditmode=true;
      this.todoForm.form.patchValue(this.EditObj);

    }
  }

  onUpdate(){
    if(this.todoForm.valid){
      let Updated_obj:Itodo={
        ...this.todoForm.value,
        id:this.EditObj.id
      }
      this.todoForm.reset();
      this.IsIneditmode=false;
      this.EmitUpdate.emit(Updated_obj)
    }
    
  }
}
