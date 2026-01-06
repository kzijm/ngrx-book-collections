import { ApplicationConfig, provideZonelessChangeDetection } from "@angular/core";

import { provideStore } from "@ngrx/store";
import { provideStoreDevtools } from "@ngrx/store-devtools";
import { provideHttpClient } from "@angular/common/http";
import { booksReducer } from "./state/books.reducer";
import { collectionReducer } from "./state/collection.reducer";

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideHttpClient(),
    provideStore({
      books: booksReducer,
      collection: collectionReducer,
    }),
    provideStoreDevtools({
      maxAge: 25,
      logOnly: false,
      autoPause: true,
      features: {
        pause: false,
        lock: true,
        persist: true,
      },
    }),
  ],
};
