import JSEncrypt from "jsencrypt";
import SM2 from "sm-crypto";

/**
 * 加密方法：兼容RSA加密和SM2加密
 */

const rsaPublicKey: string =
  "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAlf0z2bGEc6iY7BaEY1XiLqqo64+Uz5w97ZGCCf35r9CazZ07+4BqnJ5Rij+bw6wijVwKrnaZUd52z67c+Yy75SFLOq6/01gTdcnVpAz90QKJamZQIMky8UDVhsiDkxs4cMiZFKDbSgqk5SvwwxneR1cFmGm0qpZosZFmL7SCCr4CYC5gZSVqku0l9O0NEKbOkrgEL/PQKGZk+kuIqpd4s/Y0uT3q6T9UiO0nlQCtBdBdv53aGztyewVPLdEh53+MwB19WxPf8EETBsRPcTIGh1Niyi7Plg5BNTyhtbGGCnywTgz1kI5+t6yZRrO5CRtV3+mooSSHK6POWoF2q2F62QIDAQAB";
const rsaPrivateKey: string =
  "MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQCJIHtB0xeGTUMw/8si584K67I0Re9GiDaARpLFFS0YcghZ161VGVmAv86U2dIT2a3a+ntjhK3jERjTX9hHYVab/+qM/1P1MbnQk+Z6AO+YSqr/7ysY31/Qjuw6s3Put+FSkU3xg8J9CAX247Wz/I3Pg81MTj8+aeCvS5b8eQzYowl9AWaSyW7O5UzQukghnHggccHVJFH2QlFQqbG6Nu5ZIxZavc+UHkPXbdjZlrgXCdYZBBIZomdGyeosuMYFH/WG5WWGBuWWr6/vI5bwStXASGp2fPq1hTrLDzPq9t9FNBp6XzFxUpCmwbxjiRCeiLF/f6UrQNfK3EPLKWGtcj/jAgMBAAECggEABrOqsn3hoXO3O/bUc8FGhawdSoa8egMAPua0F6PAT3iLRfDPjOAvSqaVLxsyNDwoThJ941BBu15Di1kc1ehA9mDcksWL0ej7PuFrmzzeeN/1WYrT3WRVZ3kEvJ22pc0g2ws09v/MipXQzM82OzS1rZWwe/E7EA7Wp1qXZ4F3CkNjJYK5TiqL6nMzO+CD9ldzzzWXUWlHVNC6e4iJcNsHBvTDKqhW9oA9N1IS90q06zwNyoaTbsoYrfz7y9G1+vZSKzzA0BnET2T6bbLk+4CT9EwWZRa0mzwds0Ho13ZmJrrWw7VDZABmJUK2BKGFJ65VAYpvO0jz4rKtKbg9sCT4iQKBgQDU6vCHGpANDcvTxauSIhjV3T2QPsnOP7rc3Mr7rpMvPfPznxHTyvi5wZXFKrWyooUbbXYa2SgkCzlloi2wIEPucAfeXpEFb7t53Oghk74bhvQT3180K5/vjpWjD1AoHV5UFyuacpgNvcJ+n0hcJ2mg0J9WV9qJLEjt4PKRe3cHZQKBgQCk35qEw3IKy8zZliWpioz5FpLc3da9F3k0VO/6HDoD19L45hJRZfGH4fMRk2kyYLMA9TdUkzzXughsLgeLfWmQhAyZjHB831FrAebX4J7+aPYhlf1FOYNkECXL5JVnD3Vs/NC28aM9zVq7s4FhpZlLrY/r5qWYGTcxb/n1K3RppwKBgE4aADEO5VhkfygnklAAgeuxRCvtXElzxy/NLgg0eXkS2LG83+U4xxQclrvEdvIX+4ucE361uau/EkbdvrSkoUaNgdVoCvpbigGhruTiNRIT5uSDQ4D3n6tYOjueGmEcpMVj2nLFJlGkEfwwoXJsYqrC3C/n+hnnTLk1ksUa7QahAoGAJXBpRDClmvIAiIBh+QfvTzjjDKiLdND5wvpurBrwyaKe08pa6oT9vd9/NMSGpNv0igklEV2F+W7TLs2dBP3rlNeHjO6pNJH5iRUbeHYXZKotCh9nLesLfRN1ocE8c/S8s40NUB269fPF4M24WZYjI148SlNL0ygWsnE9D4FYpA0CgYEAv38KdcbFQ6M8sBoNZ2eVE8czs/E2DobT83Vn2LARuJv2Mkpn1u9xQZlODaGSs7lR5eKeWCKv1KbVg/utXt6xDHkGk8OW7hfotS0AVVHsfm7N8M4jey3eLGVnY83mEOdiDb3M38WZUP6fPC58Looz4iIMxD99tBa9b2pQnKZAi54=";

const sm2PublicKey: string =
  "04942DCDE6470E070599E029B0EA6BD2013CD0DA3ACB929239C4B8D82284B3155A07878BD76796AE2CA610C8CD1FB4455C63F8BDBD2F2DA0A0F5F1F43ED2D91C95";
const sm2PrivateKey: string = "";

/**
 * RSA 加密
 * encryptKey 加密
 * decryptKey 解密
 */
export function useRSAEncrypt() {
  function encryptKey(key: string): string | boolean {
    const encrypt = new JSEncrypt();
    encrypt.setPublicKey(rsaPublicKey);
    return encrypt.encrypt(key);
  }

  function decryptKey(key: string): string | boolean {
    const decrypt = new JSEncrypt();
    decrypt.setPrivateKey(rsaPrivateKey);
    return decrypt.decrypt(key);
  }

  return {
    encryptKey,
    decryptKey,
  };
}

/**
 * SM2 加密
 * doEncryptKey 加密
 * doDecryptKey 解密
 */
export function useSM2Encrypt() {
  function doEncryptKey(data: string): string {
    return SM2.sm2.doEncrypt(data, sm2PublicKey, 1);
  }

  function doDecryptKey(data: string): string {
    return SM2.sm2.doDecrypt(data, sm2PrivateKey, 1);
  }

  return {
    doEncryptKey,
    doDecryptKey,
  };
}
