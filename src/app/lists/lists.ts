import { CommonModule } from '@angular/common';
import { Component,OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-lists',
  imports: [CommonModule,FormsModule],
  templateUrl: './lists.html',
  styleUrl: './lists.css',
})
export class Lists implements OnInit {

   tasks : string[]=[];
   input:string='';
   showDelete:boolean=false;
   taskschecked:number[]=[];
   isCheckedAll:boolean=false;
   private storageKey = 'todo-tasks';

   ngOnInit() {
     this.loadTasks();
   }
    private loadTasks() { 
      const storedTasks = localStorage.getItem(this.storageKey);
      if (storedTasks) {
        this.tasks = JSON.parse(storedTasks);
      }
    }
    private saveTasks() {
      localStorage.setItem(this.storageKey, JSON.stringify(this.tasks));
    }
   

   onAdd(){
    if(this.input.trim() === ''){
      return;
    }
    this.tasks.push(this.input);
    this.saveTasks();
    this.input='';
   }

   
   onDelete(index: number){
    if (index < 0 || index >= this.tasks.length) {
      console.warn('onDelete: invalid index', index);
      return;
    }
   
    this.tasks.splice(index, 1);
    this.saveTasks();
   }

    onToggleComplete(index: number, isChecked: boolean) {
      if (index < 0 || index >= this.tasks.length) {
        console.warn('onToggleComplete: invalid index', index);
        return;
      }
      if(isChecked){
        this.taskschecked.push(index);
       
      }else{
        const pos = this.taskschecked.indexOf(index);
        if(pos > -1){
          this.taskschecked.splice(pos, 1);
        }
      }
       if(this.taskschecked.length > 0){
          this.showDelete = true;
        }else{
          this.showDelete = false;
        }
    }

    onDeleteSelected(){
      for(let i = this.taskschecked.length - 1; i >= 0; i--){
        const index = this.taskschecked[i];
        this.onDelete(index);
      }
      if(this.isCheckedAll){
        this.tasks=[];
        this.isCheckedAll = false;
      }
      this.taskschecked = [];
      this.showDelete = false;
    }
    onToggleCompleteAll(isChecked: boolean) {
      this.taskschecked = [];
      if (isChecked) {
        
        if(this.tasks.length > 0){
          this.isCheckedAll = true;
          this.showDelete = true;
        }
           
      } else {
        this.showDelete = false;
        this.isCheckedAll = false;
      }
    }

}
