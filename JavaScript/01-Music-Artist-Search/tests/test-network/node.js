import { setupServer } from 'msw/node'
import Network from './index';
 
export const server = setupServer(...Network.handlers);
