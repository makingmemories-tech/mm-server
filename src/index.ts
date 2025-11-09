import App from './app';
import Env from './config/env';

App.listen(Env.PORT, () => console.log('Server started on port', Env.PORT));