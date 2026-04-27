import { Pipe, PipeTransform } from '@angular/core';
import { User } from '../../feature/user/models/user.model';

@Pipe({
  name: 'search',
  standalone: true
})
export class SearchPipe implements PipeTransform {

  transform(users: User[], searchTerm: string): User[] {

    // if no search term return full list
    if (!searchTerm || searchTerm.trim() === '') {
      return users;
    }

    // convert to lowercase for case-insensitive search
    const term = searchTerm.toLowerCase();

    return users.filter(user =>
      user.name.toLowerCase().includes(term) ||
      user.email.toLowerCase().includes(term)
    );
  }
}