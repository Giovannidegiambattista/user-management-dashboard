import { Component, OnInit, computed, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { SearchService } from '../../services/search.service';
interface UserApi {
  id: number;
  name: string;
  email: string;
  address: {
    city: string;
  };
  company: {
    name: string;
  };
}

interface PostApi {
  id: number;
  userId: number;
  title: string;
  body: string;
}

@Component({
  selector: 'app-projects-section',
  imports: [CommonModule],
  templateUrl: './projects-section.html',
  styleUrl: './projects-section.css',
})
export class ProjectsSection implements OnInit {

  currentDate = new Date().toLocaleDateString('it-IT', {
    month: 'long',
    day: 'numeric',
  });
  private readonly usersUrl = 'https://jsonplaceholder.typicode.com/users';
  private readonly postsUrl = 'https://jsonplaceholder.typicode.com/posts';

  users = signal<UserApi[]>([]);
  posts = signal<PostApi[]>([]);
  deletedUserIds = signal<number[]>([]);
  loading = signal(true);
  error = signal('');

  cardColors = [
    { background: '#fee4cb', progress: '#ff942e' },
    { background: '#e9e7fd', progress: '#4f3ff0' },
    { background: '#dbf6fd', progress: '#096c86' },
    { background: '#ffd3e2', progress: '#df3670' },
    { background: '#c8f7dc', progress: '#34c471' },
    { background: '#d5deff', progress: '#4067f9' },
  ];

  constructor(
    private http: HttpClient,
    public searchService: SearchService,
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading.set(true);
    this.error.set('');

    this.http.get<UserApi[]>(this.usersUrl).subscribe({
      next: (usersResponse) => {
        this.http.get<PostApi[]>(this.postsUrl).subscribe({
          next: (postsResponse) => {
            this.users.set(usersResponse);
            this.posts.set(postsResponse);
            this.loading.set(false);
          },
          error: () => {
            this.error.set('Errore nel caricamento dei post');
            this.loading.set(false);
          },
        });
      },
      error: () => {
        this.error.set('Errore nel caricamento degli utenti');
        this.loading.set(false);
      },
    });
  }

  visibleUsers = computed(() => {
    const deletedIds = this.deletedUserIds();
    const search = this.searchService.searchTerm().trim().toLowerCase();
    const allPosts = this.posts();

    const filteredUsers = this.users().filter((user) => {
      if (deletedIds.includes(user.id)) {
        return false;
      }

      if (!search) {
        return true;
      }

      const matchesName = user.name.toLowerCase().includes(search);
      const matchesEmail = user.email.toLowerCase().includes(search);
      const matchesCity = user.address.city.toLowerCase().includes(search);
      const matchesCompany = user.company.name.toLowerCase().includes(search);

      return matchesName || matchesEmail || matchesCity || matchesCompany;
    });

    return filteredUsers.map((user, index) => {
      const userPosts = allPosts.filter((post) => post.userId === user.id);
      const color = this.cardColors[index % this.cardColors.length];
      const progress = this.calculateProgress(userPosts.length);

      return {
        id: user.id,
        name: user.name,
        email: user.email,
        city: user.address.city,
        companyName: user.company.name,
        postsCount: userPosts.length,
        progress,
        progressColor: color.progress,
        backgroundColor: color.background,
      };
    });
  });

  totalUsers = computed(() => this.visibleUsers().length);

  totalPosts = computed(() =>
    this.visibleUsers().reduce((total, user) => total + user.postsCount, 0),
  );

  totalNetEmails = computed(
    () => this.visibleUsers().filter((user) => user.email.toLowerCase().endsWith('.net')).length,
  );

  totalComEmails = computed(
    () => this.visibleUsers().filter((user) => user.email.toLowerCase().endsWith('.com')).length,
  );

  longestPostInsight = computed(() => {
    const deletedIds = this.deletedUserIds();
    const visibleUsers = this.users().filter((user) => !deletedIds.includes(user.id));
    const visibleUserIds = visibleUsers.map((user) => user.id);

    const visiblePosts = this.posts().filter((post) => visibleUserIds.includes(post.userId));

    if (!visiblePosts.length) {
      return null;
    }

    const longestPost = visiblePosts.reduce((longest, current) =>
      current.title.length > longest.title.length ? current : longest,
    );

    const author = visibleUsers.find((user) => user.id === longestPost.userId);

    if (!author) {
      return null;
    }

    return {
      userName: author.name,
      titleLength: longestPost.title.length,
    };
  });

  calculateProgress(postsCount: number): number {
    const maxPosts = 100;
    return Math.min(Math.round((postsCount / maxPosts) * 100), 100);
  }

  deleteUser(userId: number): void {
    this.deletedUserIds.update((ids) => [...ids, userId]);
  }


}
