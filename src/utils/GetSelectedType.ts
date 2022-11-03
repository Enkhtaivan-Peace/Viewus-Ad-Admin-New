type KeyData<T> = {
  // eslint-disable-next-line @typescript-eslint/ban-types
  [K in keyof T]: T[K] extends Function ? never : K;
}[keyof T];

type SKeyData<T> = Extract<KeyData<T>, string>;

/**
 * 타입 변환 공통 유틸
 * @param obj 타입을 정의할 데이터
 * @param key 기준 key
 * @param value 기준 value
 * @returns 필요한 타입만 쏙쏙 짜잔!
 */
export function getObjType<K, T>(obj: T, key: SKeyData<T>, value: string) {
  if ((subkeySplit(obj, key) as unknown as string) === value) {
    return obj as never as K;
  } else {
    return obj as never;
  }
}

export function subkeySplit<T>(data: T, subkey: SKeyData<T>) {
  return data[subkey as keyof T];
}

/**
 * 전체 오브젝트에서 특정 데이터만 빼다 쓰기
 * @param obj 전체 데이터
 * @param key 빼내고자 할 데이터의 key
 * @returns 빼내고자 했던 애
 */
export function getObjPickData<T, K>(obj: T, key: SKeyData<T>) {
  if (obj === undefined || obj === null) return obj as never;
  if (Object.prototype.hasOwnProperty.call(obj, key)) {
    return obj[key] as unknown as K;
  } else {
    return obj as never;
  }
}
