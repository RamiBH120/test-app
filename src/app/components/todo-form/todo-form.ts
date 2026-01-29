import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { TodoActions } from '../../store/todo/todo.actions';
import { selectTodoById } from '../../store/todo/todo.selectors';
import { filter, map } from 'rxjs/operators';

@Component({
  selector: 'app-todo-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './todo-form.html',
  styleUrls: ['./todo-form.css']
})
export class TodoFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private store = inject(Store);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  todoForm!: FormGroup;
  isEditMode = false;
  todoId: string | null = null;

  ngOnInit(): void {
    // Initialize form with validation
    this.todoForm = this.fb.group({
      title: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(100)
        ]
      ],
      description: [
        '',
        [
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(500)
        ]
      ],
      priority: ['medium', Validators.required],
      endDate: ['', [Validators.required, this.futureDateValidator]]
    });

    // Check if we're in edit mode
    this.route.paramMap.pipe(
      map(params => params.get('id')),
      filter(id => id !== null)
    ).subscribe(id => {
      this.isEditMode = true;
      this.todoId = id;
      this.loadTodoData(id);
    });
  }

  // Custom validator for future dates
  futureDateValidator(control: any) {
    if (!control.value) return null;
    
    const selectedDate = new Date(control.value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return selectedDate >= today ? null : { pastDate: true };
  }

  loadTodoData(id: string): void {
    this.store.select(selectTodoById(id))
      .pipe(filter(todo => todo !== undefined))
      .subscribe(todo => {
        if (todo) {
          this.todoForm.patchValue({
            title: todo.title,
            description: todo.description,
            priority: todo.priority,
            endDate: this.formatDateForInput(todo.endDate)
          });
        }
      });
  }

  formatDateForInput(date: Date): string {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  // Getters for form controls
  get titleControl() {
    return this.todoForm.get('title');
  }

  get descriptionControl() {
    return this.todoForm.get('description');
  }

  get priorityControl() {
    return this.todoForm.get('priority');
  }

  get endDateControl() {
    return this.todoForm.get('endDate');
  }

  // Error message getters
  get titleErrors(): string {
    const control = this.titleControl;
    if (!control?.touched) return '';
    
    if (control.hasError('required')) return 'Title is required';
    if (control.hasError('minlength')) {
      return `Title must be at least ${control.errors?.['minlength'].requiredLength} characters`;
    }
    if (control.hasError('maxlength')) {
      return `Title must not exceed ${control.errors?.['maxlength'].requiredLength} characters`;
    }
    return '';
  }

  get descriptionErrors(): string {
    const control = this.descriptionControl;
    if (!control?.touched) return '';
    
    if (control.hasError('required')) return 'Description is required';
    if (control.hasError('minlength')) {
      return `Description must be at least ${control.errors?.['minlength'].requiredLength} characters`;
    }
    if (control.hasError('maxlength')) {
      return `Description must not exceed ${control.errors?.['maxlength'].requiredLength} characters`;
    }
    return '';
  }

  get endDateErrors(): string {
    const control = this.endDateControl;
    if (!control?.touched) return '';
    
    if (control.hasError('required')) return 'End date is required';
    if (control.hasError('pastDate')) return 'End date must be today or in the future';
    return '';
  }

  // Character count helpers
  get titleCharCount(): string {
    const length = this.titleControl?.value?.length || 0;
    return `${length}/100`;
  }

  get descriptionCharCount(): string {
    const length = this.descriptionControl?.value?.length || 0;
    return `${length}/500`;
  }

  onSubmit(): void {
    if (this.todoForm.valid) {
      const formValue = this.todoForm.value;
      
      if (this.isEditMode && this.todoId) {
        // Update existing todo
        this.store.dispatch(TodoActions.updateTodo({
          todo: {
            id: this.todoId,
            title: formValue.title,
            description: formValue.description,
            priority: formValue.priority,
            endDate: new Date(formValue.endDate)
          }
        }));
      } else {
        // Create new todo
        this.store.dispatch(TodoActions.addTodo({
          todo: {
            title: formValue.title,
            description: formValue.description,
            priority: formValue.priority,
            endDate: new Date(formValue.endDate)
          }
        }));
      }
      
      this.router.navigate(['/todos']);
    } else {
      // Mark all fields as touched to show validation errors
      this.todoForm.markAllAsTouched();
    }
  }

  onCancel(): void {
    this.router.navigate(['/todos']);
  }
}