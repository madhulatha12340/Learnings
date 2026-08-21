import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { User } from './user/user';
import { Books } from './books/books';
import { AboutUs } from './about-us/about-us';
import { Contact } from './contact/contact';
import { SignIn } from './sign-in/sign-in';
import { Account } from './account/account';
import { NotFound } from './not-found/not-found';

const routes: Routes = [
  {path:'',redirectTo:'/user',pathMatch:'full'},
  {path:'user',component:User},
  {path:'book',component:Books},
  {path:'about-us',component:AboutUs},
  {path:'contact',component:Contact},
  {path:'sign-in',component:SignIn},
  {path:'account',component:Account},
  {path:'**',component:NotFound}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
