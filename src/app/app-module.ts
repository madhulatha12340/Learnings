import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Header } from './header/header';
import { NavBar } from './nav-bar/nav-bar';
import { Footer } from './footer/footer';
import { LeftNavMenu } from './left-nav-menu/left-nav-menu';
import { User } from './user/user';
import { Books } from './books/books';
import { AboutUs } from './about-us/about-us';
import { Contact } from './contact/contact';
import { SignIn } from './sign-in/sign-in';
import { Account } from './account/account';
import { NotFound } from './not-found/not-found';

@NgModule({
  declarations: [
    App,
    Header,
    NavBar,
    Footer,
    LeftNavMenu,
    User,
    Books,
    AboutUs,
    Contact,
    SignIn,
    Account,
    NotFound
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection()
  ],
  bootstrap: [App]
})
export class AppModule { }
