import * as migration_20261210_145600_initial from './20261210_145600_initial';
import * as migration_20261212_190434_verify_contact_channels from './20261212_190434_verify_contact_channels';

export const migrations = [
  {
    up: migration_20261210_145600_initial.up,
    down: migration_20261210_145600_initial.down,
    name: '20261210_145600_initial',
  },
  {
    up: migration_20261212_190434_verify_contact_channels.up,
    down: migration_20261212_190434_verify_contact_channels.down,
    name: '20261212_190434_verify_contact_channels'
  },
];
