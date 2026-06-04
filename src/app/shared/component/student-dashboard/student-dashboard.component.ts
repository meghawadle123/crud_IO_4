import { Component, OnInit } from '@angular/core';
import { Istudent } from '../../models/student';
import { StudentData } from '../../consts/student';
import { TodoService } from '../../service/todo.service';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {
stdArr:Array<Istudent>=[];

EditObj!:Istudent
  constructor(private _matsnackbar:TodoService) { }

  ngOnInit(): void {
    this.stdArr=StudentData
  }

  onStdAdd(student:Istudent){
       this.stdArr.push(student);
       this._matsnackbar.openSnackbar('the Student Data is Added Succesfully');
  }

  onremove(id:string){
   let getindex=this.stdArr.findIndex(t=>t.stdid===id);
   this.stdArr.splice(getindex,1);
   this._matsnackbar.openSnackbar('The student DAta is removed succesfully');
  }

  onEdit(student:Istudent){
      this.EditObj=student
  }

  Onupdate(student:Istudent){
    let getindex=this.stdArr.findIndex(t=>t.stdid===student.stdid);
    this.stdArr[getindex]=student;
    this._matsnackbar.openSnackbar('the student is updated succesfully')
  }
}
