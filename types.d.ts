interface VerifySha256sum {
  (__filename: string): void;
}

interface Install {
  (verifySha256sum: VerifySha256sum): void;
}

interface Uninstall {
  (verifySha256sum: VerifySha256sum): void;
}

interface UpdateChecksum {
  (verifySha256sum: VerifySha256sum): void;
}

interface VerifyChecksum {
  (verifySha256sum: VerifySha256sum): void;
}

export {
  VerifySha256sum,
  Install,
  Uninstall,
  UpdateChecksum,
  VerifyChecksum,
}