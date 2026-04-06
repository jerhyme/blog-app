import { Component } from '@angular/core';

@Component({
  selector: 'app-posts',
  imports: [],
  templateUrl: './posts.html',
  styleUrl: './posts.css'
})
export class Posts {
  posts = [
    { title: 'Post 1', description: 'This is the first post.' },
    { title: 'Post 2', description: 'This is the second post.' },
    { title: 'Post 3', description: 'This is the third post.' }
  ];

  deletePost(index: number) {
    this.posts.splice(index, 1);
  }
}