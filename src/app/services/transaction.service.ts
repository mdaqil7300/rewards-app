import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, delay, Observable, throwError } from 'rxjs';
import logger from '../logger/logger';
import { Transaction } from '../models/transaction.model';

@Injectable({
  providedIn: 'root',
})
export class TransactionService {
  private apiUrl = 'data/transactions.json';

  constructor(private http: HttpClient) { }

  getTransactions(): Observable<Transaction[]> {
    logger.info('Fetching transactions');

    return this.http.get<Transaction[]>(this.apiUrl).pipe(
      delay(1000),

      catchError((error) => {
        logger.error('API Error');

        return throwError(() => error);
      }),
    );
  }
}
