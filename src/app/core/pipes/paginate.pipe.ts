import { Pipe, PipeTransform } from '@angular/core';
import { User } from '../../feature/user/models/user.model';

@Pipe({
  name: 'paginate',
  standalone: true
})
export class PaginatePipe implements PipeTransform {

  transform(users: User[], currentPage: number, pageSize: number): User[] {
    if (!users || users.length === 0) return [];

    const start = (currentPage - 1) * pageSize;
    const end = start + pageSize;

    return users.slice(start, end);
  }
}