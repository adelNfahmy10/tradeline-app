import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment.prod';

@Injectable({
  providedIn: 'root',
})
export class CallBackService {
  private readonly _HttpClient = inject(HttpClient);

  options = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
    }),
  };

  sendCallback(data: any) {
    return this._HttpClient.post(
      `${environment.baseUrl}call-back/`,
      data,
      this.options
    );
  }
}
