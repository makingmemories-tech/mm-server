import Env from './config/env';
import Database from './config/db';
import App from './app';

new Database();

App.listen(Env.PORT, () => console.log('Server started on port', Env.PORT));