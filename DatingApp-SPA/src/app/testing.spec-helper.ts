import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { AppModule } from './app.module';
import { AuthService } from './_services/auth.service';

export function configureAppTest() {
  const user = { id: 1, knownAs: 'Alex', photos: [] };
  TestBed.configureTestingModule({
    imports: [AppModule, HttpClientTestingModule],
    providers: [{ provide: ActivatedRoute, useValue: { data: of({ user }) } }]
  });
  TestBed.inject(AuthService).decodedToken = { nameid: user.id };
}
