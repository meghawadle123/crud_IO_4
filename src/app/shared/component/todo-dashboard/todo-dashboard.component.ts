import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../models/todo';
import { todos } from '../../consts/todo';
import { TodoService } from '../../service/todo.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {
todoArr:Array<Itodo>=[];

EditObj!:Itodo
  constructor(private _matsncakbr:TodoService) { }

  ngOnInit(): void {
    this.todoArr=todos;
  }

  OnAddTodo(todo:Itodo){
    this.todoArr.push(todo);
    this._matsncakbr.openSnackbar('the todoItem is Added succesfully')
  }

  onRemove(id:string){
    let getindex=this.todoArr.findIndex(t=>t.id===id);
    this.todoArr.splice(getindex,1);
    this._matsncakbr.openSnackbar('the todoItem is Removed succesfully');
  }

  OnEdit(todo:Itodo){
   this.EditObj=todo;
  }

  onUpdate(todo:Itodo){
    let getindex=this.todoArr.findIndex(t=>t.id===todo.id);
    this.todoArr[getindex]=todo;
    this._matsncakbr.openSnackbar('the TodoItem is Updated Succesfully');
  }

}
