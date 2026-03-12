import * as path from 'path'
import {compile} from '@app/this/lib/compile'
import {compileConfig} from '@local/config/compile'

compile(compileConfig)
  .then(console.log, console.error)