
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Pessoa
 * 
 */
export type Pessoa = $Result.DefaultSelection<Prisma.$PessoaPayload>
/**
 * Model Carro
 * 
 */
export type Carro = $Result.DefaultSelection<Prisma.$CarroPayload>
/**
 * Model PessoaPorCarro
 * 
 */
export type PessoaPorCarro = $Result.DefaultSelection<Prisma.$PessoaPorCarroPayload>
/**
 * Model Telefone
 * 
 */
export type Telefone = $Result.DefaultSelection<Prisma.$TelefonePayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Pessoas
 * const pessoas = await prisma.pessoa.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Pessoas
   * const pessoas = await prisma.pessoa.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.pessoa`: Exposes CRUD operations for the **Pessoa** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Pessoas
    * const pessoas = await prisma.pessoa.findMany()
    * ```
    */
  get pessoa(): Prisma.PessoaDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.carro`: Exposes CRUD operations for the **Carro** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Carros
    * const carros = await prisma.carro.findMany()
    * ```
    */
  get carro(): Prisma.CarroDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.pessoaPorCarro`: Exposes CRUD operations for the **PessoaPorCarro** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PessoaPorCarros
    * const pessoaPorCarros = await prisma.pessoaPorCarro.findMany()
    * ```
    */
  get pessoaPorCarro(): Prisma.PessoaPorCarroDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.telefone`: Exposes CRUD operations for the **Telefone** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Telefones
    * const telefones = await prisma.telefone.findMany()
    * ```
    */
  get telefone(): Prisma.TelefoneDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.14.0
   * Query Engine version: 717184b7b35ea05dfa71a3236b7af656013e1e49
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Pessoa: 'Pessoa',
    Carro: 'Carro',
    PessoaPorCarro: 'PessoaPorCarro',
    Telefone: 'Telefone'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "pessoa" | "carro" | "pessoaPorCarro" | "telefone"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Pessoa: {
        payload: Prisma.$PessoaPayload<ExtArgs>
        fields: Prisma.PessoaFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PessoaFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PessoaPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PessoaFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PessoaPayload>
          }
          findFirst: {
            args: Prisma.PessoaFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PessoaPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PessoaFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PessoaPayload>
          }
          findMany: {
            args: Prisma.PessoaFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PessoaPayload>[]
          }
          create: {
            args: Prisma.PessoaCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PessoaPayload>
          }
          createMany: {
            args: Prisma.PessoaCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PessoaCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PessoaPayload>[]
          }
          delete: {
            args: Prisma.PessoaDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PessoaPayload>
          }
          update: {
            args: Prisma.PessoaUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PessoaPayload>
          }
          deleteMany: {
            args: Prisma.PessoaDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PessoaUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PessoaUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PessoaPayload>[]
          }
          upsert: {
            args: Prisma.PessoaUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PessoaPayload>
          }
          aggregate: {
            args: Prisma.PessoaAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePessoa>
          }
          groupBy: {
            args: Prisma.PessoaGroupByArgs<ExtArgs>
            result: $Utils.Optional<PessoaGroupByOutputType>[]
          }
          count: {
            args: Prisma.PessoaCountArgs<ExtArgs>
            result: $Utils.Optional<PessoaCountAggregateOutputType> | number
          }
        }
      }
      Carro: {
        payload: Prisma.$CarroPayload<ExtArgs>
        fields: Prisma.CarroFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CarroFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CarroPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CarroFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CarroPayload>
          }
          findFirst: {
            args: Prisma.CarroFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CarroPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CarroFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CarroPayload>
          }
          findMany: {
            args: Prisma.CarroFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CarroPayload>[]
          }
          create: {
            args: Prisma.CarroCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CarroPayload>
          }
          createMany: {
            args: Prisma.CarroCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CarroCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CarroPayload>[]
          }
          delete: {
            args: Prisma.CarroDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CarroPayload>
          }
          update: {
            args: Prisma.CarroUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CarroPayload>
          }
          deleteMany: {
            args: Prisma.CarroDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CarroUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CarroUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CarroPayload>[]
          }
          upsert: {
            args: Prisma.CarroUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CarroPayload>
          }
          aggregate: {
            args: Prisma.CarroAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCarro>
          }
          groupBy: {
            args: Prisma.CarroGroupByArgs<ExtArgs>
            result: $Utils.Optional<CarroGroupByOutputType>[]
          }
          count: {
            args: Prisma.CarroCountArgs<ExtArgs>
            result: $Utils.Optional<CarroCountAggregateOutputType> | number
          }
        }
      }
      PessoaPorCarro: {
        payload: Prisma.$PessoaPorCarroPayload<ExtArgs>
        fields: Prisma.PessoaPorCarroFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PessoaPorCarroFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PessoaPorCarroPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PessoaPorCarroFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PessoaPorCarroPayload>
          }
          findFirst: {
            args: Prisma.PessoaPorCarroFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PessoaPorCarroPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PessoaPorCarroFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PessoaPorCarroPayload>
          }
          findMany: {
            args: Prisma.PessoaPorCarroFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PessoaPorCarroPayload>[]
          }
          create: {
            args: Prisma.PessoaPorCarroCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PessoaPorCarroPayload>
          }
          createMany: {
            args: Prisma.PessoaPorCarroCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PessoaPorCarroCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PessoaPorCarroPayload>[]
          }
          delete: {
            args: Prisma.PessoaPorCarroDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PessoaPorCarroPayload>
          }
          update: {
            args: Prisma.PessoaPorCarroUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PessoaPorCarroPayload>
          }
          deleteMany: {
            args: Prisma.PessoaPorCarroDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PessoaPorCarroUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PessoaPorCarroUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PessoaPorCarroPayload>[]
          }
          upsert: {
            args: Prisma.PessoaPorCarroUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PessoaPorCarroPayload>
          }
          aggregate: {
            args: Prisma.PessoaPorCarroAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePessoaPorCarro>
          }
          groupBy: {
            args: Prisma.PessoaPorCarroGroupByArgs<ExtArgs>
            result: $Utils.Optional<PessoaPorCarroGroupByOutputType>[]
          }
          count: {
            args: Prisma.PessoaPorCarroCountArgs<ExtArgs>
            result: $Utils.Optional<PessoaPorCarroCountAggregateOutputType> | number
          }
        }
      }
      Telefone: {
        payload: Prisma.$TelefonePayload<ExtArgs>
        fields: Prisma.TelefoneFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TelefoneFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TelefonePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TelefoneFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TelefonePayload>
          }
          findFirst: {
            args: Prisma.TelefoneFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TelefonePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TelefoneFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TelefonePayload>
          }
          findMany: {
            args: Prisma.TelefoneFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TelefonePayload>[]
          }
          create: {
            args: Prisma.TelefoneCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TelefonePayload>
          }
          createMany: {
            args: Prisma.TelefoneCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TelefoneCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TelefonePayload>[]
          }
          delete: {
            args: Prisma.TelefoneDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TelefonePayload>
          }
          update: {
            args: Prisma.TelefoneUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TelefonePayload>
          }
          deleteMany: {
            args: Prisma.TelefoneDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TelefoneUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TelefoneUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TelefonePayload>[]
          }
          upsert: {
            args: Prisma.TelefoneUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TelefonePayload>
          }
          aggregate: {
            args: Prisma.TelefoneAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTelefone>
          }
          groupBy: {
            args: Prisma.TelefoneGroupByArgs<ExtArgs>
            result: $Utils.Optional<TelefoneGroupByOutputType>[]
          }
          count: {
            args: Prisma.TelefoneCountArgs<ExtArgs>
            result: $Utils.Optional<TelefoneCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    pessoa?: PessoaOmit
    carro?: CarroOmit
    pessoaPorCarro?: PessoaPorCarroOmit
    telefone?: TelefoneOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type PessoaCountOutputType
   */

  export type PessoaCountOutputType = {
    carros: number
    telefones: number
  }

  export type PessoaCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    carros?: boolean | PessoaCountOutputTypeCountCarrosArgs
    telefones?: boolean | PessoaCountOutputTypeCountTelefonesArgs
  }

  // Custom InputTypes
  /**
   * PessoaCountOutputType without action
   */
  export type PessoaCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PessoaCountOutputType
     */
    select?: PessoaCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PessoaCountOutputType without action
   */
  export type PessoaCountOutputTypeCountCarrosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PessoaPorCarroWhereInput
  }

  /**
   * PessoaCountOutputType without action
   */
  export type PessoaCountOutputTypeCountTelefonesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TelefoneWhereInput
  }


  /**
   * Count Type CarroCountOutputType
   */

  export type CarroCountOutputType = {
    pessoas: number
  }

  export type CarroCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pessoas?: boolean | CarroCountOutputTypeCountPessoasArgs
  }

  // Custom InputTypes
  /**
   * CarroCountOutputType without action
   */
  export type CarroCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CarroCountOutputType
     */
    select?: CarroCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CarroCountOutputType without action
   */
  export type CarroCountOutputTypeCountPessoasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PessoaPorCarroWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Pessoa
   */

  export type AggregatePessoa = {
    _count: PessoaCountAggregateOutputType | null
    _avg: PessoaAvgAggregateOutputType | null
    _sum: PessoaSumAggregateOutputType | null
    _min: PessoaMinAggregateOutputType | null
    _max: PessoaMaxAggregateOutputType | null
  }

  export type PessoaAvgAggregateOutputType = {
    idpessoa: number | null
  }

  export type PessoaSumAggregateOutputType = {
    idpessoa: number | null
  }

  export type PessoaMinAggregateOutputType = {
    idpessoa: number | null
    nome: string | null
    email: string | null
  }

  export type PessoaMaxAggregateOutputType = {
    idpessoa: number | null
    nome: string | null
    email: string | null
  }

  export type PessoaCountAggregateOutputType = {
    idpessoa: number
    nome: number
    email: number
    _all: number
  }


  export type PessoaAvgAggregateInputType = {
    idpessoa?: true
  }

  export type PessoaSumAggregateInputType = {
    idpessoa?: true
  }

  export type PessoaMinAggregateInputType = {
    idpessoa?: true
    nome?: true
    email?: true
  }

  export type PessoaMaxAggregateInputType = {
    idpessoa?: true
    nome?: true
    email?: true
  }

  export type PessoaCountAggregateInputType = {
    idpessoa?: true
    nome?: true
    email?: true
    _all?: true
  }

  export type PessoaAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Pessoa to aggregate.
     */
    where?: PessoaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Pessoas to fetch.
     */
    orderBy?: PessoaOrderByWithRelationInput | PessoaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PessoaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Pessoas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Pessoas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Pessoas
    **/
    _count?: true | PessoaCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PessoaAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PessoaSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PessoaMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PessoaMaxAggregateInputType
  }

  export type GetPessoaAggregateType<T extends PessoaAggregateArgs> = {
        [P in keyof T & keyof AggregatePessoa]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePessoa[P]>
      : GetScalarType<T[P], AggregatePessoa[P]>
  }




  export type PessoaGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PessoaWhereInput
    orderBy?: PessoaOrderByWithAggregationInput | PessoaOrderByWithAggregationInput[]
    by: PessoaScalarFieldEnum[] | PessoaScalarFieldEnum
    having?: PessoaScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PessoaCountAggregateInputType | true
    _avg?: PessoaAvgAggregateInputType
    _sum?: PessoaSumAggregateInputType
    _min?: PessoaMinAggregateInputType
    _max?: PessoaMaxAggregateInputType
  }

  export type PessoaGroupByOutputType = {
    idpessoa: number
    nome: string
    email: string
    _count: PessoaCountAggregateOutputType | null
    _avg: PessoaAvgAggregateOutputType | null
    _sum: PessoaSumAggregateOutputType | null
    _min: PessoaMinAggregateOutputType | null
    _max: PessoaMaxAggregateOutputType | null
  }

  type GetPessoaGroupByPayload<T extends PessoaGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PessoaGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PessoaGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PessoaGroupByOutputType[P]>
            : GetScalarType<T[P], PessoaGroupByOutputType[P]>
        }
      >
    >


  export type PessoaSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    idpessoa?: boolean
    nome?: boolean
    email?: boolean
    carros?: boolean | Pessoa$carrosArgs<ExtArgs>
    telefones?: boolean | Pessoa$telefonesArgs<ExtArgs>
    _count?: boolean | PessoaCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["pessoa"]>

  export type PessoaSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    idpessoa?: boolean
    nome?: boolean
    email?: boolean
  }, ExtArgs["result"]["pessoa"]>

  export type PessoaSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    idpessoa?: boolean
    nome?: boolean
    email?: boolean
  }, ExtArgs["result"]["pessoa"]>

  export type PessoaSelectScalar = {
    idpessoa?: boolean
    nome?: boolean
    email?: boolean
  }

  export type PessoaOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"idpessoa" | "nome" | "email", ExtArgs["result"]["pessoa"]>
  export type PessoaInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    carros?: boolean | Pessoa$carrosArgs<ExtArgs>
    telefones?: boolean | Pessoa$telefonesArgs<ExtArgs>
    _count?: boolean | PessoaCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PessoaIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type PessoaIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $PessoaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Pessoa"
    objects: {
      carros: Prisma.$PessoaPorCarroPayload<ExtArgs>[]
      telefones: Prisma.$TelefonePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      idpessoa: number
      nome: string
      email: string
    }, ExtArgs["result"]["pessoa"]>
    composites: {}
  }

  type PessoaGetPayload<S extends boolean | null | undefined | PessoaDefaultArgs> = $Result.GetResult<Prisma.$PessoaPayload, S>

  type PessoaCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PessoaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PessoaCountAggregateInputType | true
    }

  export interface PessoaDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Pessoa'], meta: { name: 'Pessoa' } }
    /**
     * Find zero or one Pessoa that matches the filter.
     * @param {PessoaFindUniqueArgs} args - Arguments to find a Pessoa
     * @example
     * // Get one Pessoa
     * const pessoa = await prisma.pessoa.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PessoaFindUniqueArgs>(args: SelectSubset<T, PessoaFindUniqueArgs<ExtArgs>>): Prisma__PessoaClient<$Result.GetResult<Prisma.$PessoaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Pessoa that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PessoaFindUniqueOrThrowArgs} args - Arguments to find a Pessoa
     * @example
     * // Get one Pessoa
     * const pessoa = await prisma.pessoa.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PessoaFindUniqueOrThrowArgs>(args: SelectSubset<T, PessoaFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PessoaClient<$Result.GetResult<Prisma.$PessoaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Pessoa that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PessoaFindFirstArgs} args - Arguments to find a Pessoa
     * @example
     * // Get one Pessoa
     * const pessoa = await prisma.pessoa.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PessoaFindFirstArgs>(args?: SelectSubset<T, PessoaFindFirstArgs<ExtArgs>>): Prisma__PessoaClient<$Result.GetResult<Prisma.$PessoaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Pessoa that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PessoaFindFirstOrThrowArgs} args - Arguments to find a Pessoa
     * @example
     * // Get one Pessoa
     * const pessoa = await prisma.pessoa.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PessoaFindFirstOrThrowArgs>(args?: SelectSubset<T, PessoaFindFirstOrThrowArgs<ExtArgs>>): Prisma__PessoaClient<$Result.GetResult<Prisma.$PessoaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Pessoas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PessoaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Pessoas
     * const pessoas = await prisma.pessoa.findMany()
     * 
     * // Get first 10 Pessoas
     * const pessoas = await prisma.pessoa.findMany({ take: 10 })
     * 
     * // Only select the `idpessoa`
     * const pessoaWithIdpessoaOnly = await prisma.pessoa.findMany({ select: { idpessoa: true } })
     * 
     */
    findMany<T extends PessoaFindManyArgs>(args?: SelectSubset<T, PessoaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PessoaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Pessoa.
     * @param {PessoaCreateArgs} args - Arguments to create a Pessoa.
     * @example
     * // Create one Pessoa
     * const Pessoa = await prisma.pessoa.create({
     *   data: {
     *     // ... data to create a Pessoa
     *   }
     * })
     * 
     */
    create<T extends PessoaCreateArgs>(args: SelectSubset<T, PessoaCreateArgs<ExtArgs>>): Prisma__PessoaClient<$Result.GetResult<Prisma.$PessoaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Pessoas.
     * @param {PessoaCreateManyArgs} args - Arguments to create many Pessoas.
     * @example
     * // Create many Pessoas
     * const pessoa = await prisma.pessoa.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PessoaCreateManyArgs>(args?: SelectSubset<T, PessoaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Pessoas and returns the data saved in the database.
     * @param {PessoaCreateManyAndReturnArgs} args - Arguments to create many Pessoas.
     * @example
     * // Create many Pessoas
     * const pessoa = await prisma.pessoa.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Pessoas and only return the `idpessoa`
     * const pessoaWithIdpessoaOnly = await prisma.pessoa.createManyAndReturn({
     *   select: { idpessoa: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PessoaCreateManyAndReturnArgs>(args?: SelectSubset<T, PessoaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PessoaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Pessoa.
     * @param {PessoaDeleteArgs} args - Arguments to delete one Pessoa.
     * @example
     * // Delete one Pessoa
     * const Pessoa = await prisma.pessoa.delete({
     *   where: {
     *     // ... filter to delete one Pessoa
     *   }
     * })
     * 
     */
    delete<T extends PessoaDeleteArgs>(args: SelectSubset<T, PessoaDeleteArgs<ExtArgs>>): Prisma__PessoaClient<$Result.GetResult<Prisma.$PessoaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Pessoa.
     * @param {PessoaUpdateArgs} args - Arguments to update one Pessoa.
     * @example
     * // Update one Pessoa
     * const pessoa = await prisma.pessoa.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PessoaUpdateArgs>(args: SelectSubset<T, PessoaUpdateArgs<ExtArgs>>): Prisma__PessoaClient<$Result.GetResult<Prisma.$PessoaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Pessoas.
     * @param {PessoaDeleteManyArgs} args - Arguments to filter Pessoas to delete.
     * @example
     * // Delete a few Pessoas
     * const { count } = await prisma.pessoa.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PessoaDeleteManyArgs>(args?: SelectSubset<T, PessoaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Pessoas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PessoaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Pessoas
     * const pessoa = await prisma.pessoa.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PessoaUpdateManyArgs>(args: SelectSubset<T, PessoaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Pessoas and returns the data updated in the database.
     * @param {PessoaUpdateManyAndReturnArgs} args - Arguments to update many Pessoas.
     * @example
     * // Update many Pessoas
     * const pessoa = await prisma.pessoa.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Pessoas and only return the `idpessoa`
     * const pessoaWithIdpessoaOnly = await prisma.pessoa.updateManyAndReturn({
     *   select: { idpessoa: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PessoaUpdateManyAndReturnArgs>(args: SelectSubset<T, PessoaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PessoaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Pessoa.
     * @param {PessoaUpsertArgs} args - Arguments to update or create a Pessoa.
     * @example
     * // Update or create a Pessoa
     * const pessoa = await prisma.pessoa.upsert({
     *   create: {
     *     // ... data to create a Pessoa
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Pessoa we want to update
     *   }
     * })
     */
    upsert<T extends PessoaUpsertArgs>(args: SelectSubset<T, PessoaUpsertArgs<ExtArgs>>): Prisma__PessoaClient<$Result.GetResult<Prisma.$PessoaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Pessoas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PessoaCountArgs} args - Arguments to filter Pessoas to count.
     * @example
     * // Count the number of Pessoas
     * const count = await prisma.pessoa.count({
     *   where: {
     *     // ... the filter for the Pessoas we want to count
     *   }
     * })
    **/
    count<T extends PessoaCountArgs>(
      args?: Subset<T, PessoaCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PessoaCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Pessoa.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PessoaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PessoaAggregateArgs>(args: Subset<T, PessoaAggregateArgs>): Prisma.PrismaPromise<GetPessoaAggregateType<T>>

    /**
     * Group by Pessoa.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PessoaGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PessoaGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PessoaGroupByArgs['orderBy'] }
        : { orderBy?: PessoaGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PessoaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPessoaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Pessoa model
   */
  readonly fields: PessoaFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Pessoa.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PessoaClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    carros<T extends Pessoa$carrosArgs<ExtArgs> = {}>(args?: Subset<T, Pessoa$carrosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PessoaPorCarroPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    telefones<T extends Pessoa$telefonesArgs<ExtArgs> = {}>(args?: Subset<T, Pessoa$telefonesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TelefonePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Pessoa model
   */
  interface PessoaFieldRefs {
    readonly idpessoa: FieldRef<"Pessoa", 'Int'>
    readonly nome: FieldRef<"Pessoa", 'String'>
    readonly email: FieldRef<"Pessoa", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Pessoa findUnique
   */
  export type PessoaFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pessoa
     */
    select?: PessoaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pessoa
     */
    omit?: PessoaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PessoaInclude<ExtArgs> | null
    /**
     * Filter, which Pessoa to fetch.
     */
    where: PessoaWhereUniqueInput
  }

  /**
   * Pessoa findUniqueOrThrow
   */
  export type PessoaFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pessoa
     */
    select?: PessoaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pessoa
     */
    omit?: PessoaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PessoaInclude<ExtArgs> | null
    /**
     * Filter, which Pessoa to fetch.
     */
    where: PessoaWhereUniqueInput
  }

  /**
   * Pessoa findFirst
   */
  export type PessoaFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pessoa
     */
    select?: PessoaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pessoa
     */
    omit?: PessoaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PessoaInclude<ExtArgs> | null
    /**
     * Filter, which Pessoa to fetch.
     */
    where?: PessoaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Pessoas to fetch.
     */
    orderBy?: PessoaOrderByWithRelationInput | PessoaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Pessoas.
     */
    cursor?: PessoaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Pessoas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Pessoas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Pessoas.
     */
    distinct?: PessoaScalarFieldEnum | PessoaScalarFieldEnum[]
  }

  /**
   * Pessoa findFirstOrThrow
   */
  export type PessoaFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pessoa
     */
    select?: PessoaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pessoa
     */
    omit?: PessoaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PessoaInclude<ExtArgs> | null
    /**
     * Filter, which Pessoa to fetch.
     */
    where?: PessoaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Pessoas to fetch.
     */
    orderBy?: PessoaOrderByWithRelationInput | PessoaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Pessoas.
     */
    cursor?: PessoaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Pessoas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Pessoas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Pessoas.
     */
    distinct?: PessoaScalarFieldEnum | PessoaScalarFieldEnum[]
  }

  /**
   * Pessoa findMany
   */
  export type PessoaFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pessoa
     */
    select?: PessoaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pessoa
     */
    omit?: PessoaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PessoaInclude<ExtArgs> | null
    /**
     * Filter, which Pessoas to fetch.
     */
    where?: PessoaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Pessoas to fetch.
     */
    orderBy?: PessoaOrderByWithRelationInput | PessoaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Pessoas.
     */
    cursor?: PessoaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Pessoas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Pessoas.
     */
    skip?: number
    distinct?: PessoaScalarFieldEnum | PessoaScalarFieldEnum[]
  }

  /**
   * Pessoa create
   */
  export type PessoaCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pessoa
     */
    select?: PessoaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pessoa
     */
    omit?: PessoaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PessoaInclude<ExtArgs> | null
    /**
     * The data needed to create a Pessoa.
     */
    data: XOR<PessoaCreateInput, PessoaUncheckedCreateInput>
  }

  /**
   * Pessoa createMany
   */
  export type PessoaCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Pessoas.
     */
    data: PessoaCreateManyInput | PessoaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Pessoa createManyAndReturn
   */
  export type PessoaCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pessoa
     */
    select?: PessoaSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Pessoa
     */
    omit?: PessoaOmit<ExtArgs> | null
    /**
     * The data used to create many Pessoas.
     */
    data: PessoaCreateManyInput | PessoaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Pessoa update
   */
  export type PessoaUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pessoa
     */
    select?: PessoaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pessoa
     */
    omit?: PessoaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PessoaInclude<ExtArgs> | null
    /**
     * The data needed to update a Pessoa.
     */
    data: XOR<PessoaUpdateInput, PessoaUncheckedUpdateInput>
    /**
     * Choose, which Pessoa to update.
     */
    where: PessoaWhereUniqueInput
  }

  /**
   * Pessoa updateMany
   */
  export type PessoaUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Pessoas.
     */
    data: XOR<PessoaUpdateManyMutationInput, PessoaUncheckedUpdateManyInput>
    /**
     * Filter which Pessoas to update
     */
    where?: PessoaWhereInput
    /**
     * Limit how many Pessoas to update.
     */
    limit?: number
  }

  /**
   * Pessoa updateManyAndReturn
   */
  export type PessoaUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pessoa
     */
    select?: PessoaSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Pessoa
     */
    omit?: PessoaOmit<ExtArgs> | null
    /**
     * The data used to update Pessoas.
     */
    data: XOR<PessoaUpdateManyMutationInput, PessoaUncheckedUpdateManyInput>
    /**
     * Filter which Pessoas to update
     */
    where?: PessoaWhereInput
    /**
     * Limit how many Pessoas to update.
     */
    limit?: number
  }

  /**
   * Pessoa upsert
   */
  export type PessoaUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pessoa
     */
    select?: PessoaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pessoa
     */
    omit?: PessoaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PessoaInclude<ExtArgs> | null
    /**
     * The filter to search for the Pessoa to update in case it exists.
     */
    where: PessoaWhereUniqueInput
    /**
     * In case the Pessoa found by the `where` argument doesn't exist, create a new Pessoa with this data.
     */
    create: XOR<PessoaCreateInput, PessoaUncheckedCreateInput>
    /**
     * In case the Pessoa was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PessoaUpdateInput, PessoaUncheckedUpdateInput>
  }

  /**
   * Pessoa delete
   */
  export type PessoaDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pessoa
     */
    select?: PessoaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pessoa
     */
    omit?: PessoaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PessoaInclude<ExtArgs> | null
    /**
     * Filter which Pessoa to delete.
     */
    where: PessoaWhereUniqueInput
  }

  /**
   * Pessoa deleteMany
   */
  export type PessoaDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Pessoas to delete
     */
    where?: PessoaWhereInput
    /**
     * Limit how many Pessoas to delete.
     */
    limit?: number
  }

  /**
   * Pessoa.carros
   */
  export type Pessoa$carrosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PessoaPorCarro
     */
    select?: PessoaPorCarroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PessoaPorCarro
     */
    omit?: PessoaPorCarroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PessoaPorCarroInclude<ExtArgs> | null
    where?: PessoaPorCarroWhereInput
    orderBy?: PessoaPorCarroOrderByWithRelationInput | PessoaPorCarroOrderByWithRelationInput[]
    cursor?: PessoaPorCarroWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PessoaPorCarroScalarFieldEnum | PessoaPorCarroScalarFieldEnum[]
  }

  /**
   * Pessoa.telefones
   */
  export type Pessoa$telefonesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Telefone
     */
    select?: TelefoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Telefone
     */
    omit?: TelefoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TelefoneInclude<ExtArgs> | null
    where?: TelefoneWhereInput
    orderBy?: TelefoneOrderByWithRelationInput | TelefoneOrderByWithRelationInput[]
    cursor?: TelefoneWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TelefoneScalarFieldEnum | TelefoneScalarFieldEnum[]
  }

  /**
   * Pessoa without action
   */
  export type PessoaDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pessoa
     */
    select?: PessoaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pessoa
     */
    omit?: PessoaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PessoaInclude<ExtArgs> | null
  }


  /**
   * Model Carro
   */

  export type AggregateCarro = {
    _count: CarroCountAggregateOutputType | null
    _avg: CarroAvgAggregateOutputType | null
    _sum: CarroSumAggregateOutputType | null
    _min: CarroMinAggregateOutputType | null
    _max: CarroMaxAggregateOutputType | null
  }

  export type CarroAvgAggregateOutputType = {
    idcarro: number | null
    ano: number | null
  }

  export type CarroSumAggregateOutputType = {
    idcarro: number | null
    ano: number | null
  }

  export type CarroMinAggregateOutputType = {
    idcarro: number | null
    modelo: string | null
    marca: string | null
    ano: number | null
  }

  export type CarroMaxAggregateOutputType = {
    idcarro: number | null
    modelo: string | null
    marca: string | null
    ano: number | null
  }

  export type CarroCountAggregateOutputType = {
    idcarro: number
    modelo: number
    marca: number
    ano: number
    _all: number
  }


  export type CarroAvgAggregateInputType = {
    idcarro?: true
    ano?: true
  }

  export type CarroSumAggregateInputType = {
    idcarro?: true
    ano?: true
  }

  export type CarroMinAggregateInputType = {
    idcarro?: true
    modelo?: true
    marca?: true
    ano?: true
  }

  export type CarroMaxAggregateInputType = {
    idcarro?: true
    modelo?: true
    marca?: true
    ano?: true
  }

  export type CarroCountAggregateInputType = {
    idcarro?: true
    modelo?: true
    marca?: true
    ano?: true
    _all?: true
  }

  export type CarroAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Carro to aggregate.
     */
    where?: CarroWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Carros to fetch.
     */
    orderBy?: CarroOrderByWithRelationInput | CarroOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CarroWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Carros from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Carros.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Carros
    **/
    _count?: true | CarroCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CarroAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CarroSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CarroMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CarroMaxAggregateInputType
  }

  export type GetCarroAggregateType<T extends CarroAggregateArgs> = {
        [P in keyof T & keyof AggregateCarro]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCarro[P]>
      : GetScalarType<T[P], AggregateCarro[P]>
  }




  export type CarroGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CarroWhereInput
    orderBy?: CarroOrderByWithAggregationInput | CarroOrderByWithAggregationInput[]
    by: CarroScalarFieldEnum[] | CarroScalarFieldEnum
    having?: CarroScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CarroCountAggregateInputType | true
    _avg?: CarroAvgAggregateInputType
    _sum?: CarroSumAggregateInputType
    _min?: CarroMinAggregateInputType
    _max?: CarroMaxAggregateInputType
  }

  export type CarroGroupByOutputType = {
    idcarro: number
    modelo: string
    marca: string
    ano: number
    _count: CarroCountAggregateOutputType | null
    _avg: CarroAvgAggregateOutputType | null
    _sum: CarroSumAggregateOutputType | null
    _min: CarroMinAggregateOutputType | null
    _max: CarroMaxAggregateOutputType | null
  }

  type GetCarroGroupByPayload<T extends CarroGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CarroGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CarroGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CarroGroupByOutputType[P]>
            : GetScalarType<T[P], CarroGroupByOutputType[P]>
        }
      >
    >


  export type CarroSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    idcarro?: boolean
    modelo?: boolean
    marca?: boolean
    ano?: boolean
    pessoas?: boolean | Carro$pessoasArgs<ExtArgs>
    _count?: boolean | CarroCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["carro"]>

  export type CarroSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    idcarro?: boolean
    modelo?: boolean
    marca?: boolean
    ano?: boolean
  }, ExtArgs["result"]["carro"]>

  export type CarroSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    idcarro?: boolean
    modelo?: boolean
    marca?: boolean
    ano?: boolean
  }, ExtArgs["result"]["carro"]>

  export type CarroSelectScalar = {
    idcarro?: boolean
    modelo?: boolean
    marca?: boolean
    ano?: boolean
  }

  export type CarroOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"idcarro" | "modelo" | "marca" | "ano", ExtArgs["result"]["carro"]>
  export type CarroInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pessoas?: boolean | Carro$pessoasArgs<ExtArgs>
    _count?: boolean | CarroCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CarroIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type CarroIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $CarroPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Carro"
    objects: {
      pessoas: Prisma.$PessoaPorCarroPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      idcarro: number
      modelo: string
      marca: string
      ano: number
    }, ExtArgs["result"]["carro"]>
    composites: {}
  }

  type CarroGetPayload<S extends boolean | null | undefined | CarroDefaultArgs> = $Result.GetResult<Prisma.$CarroPayload, S>

  type CarroCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CarroFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CarroCountAggregateInputType | true
    }

  export interface CarroDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Carro'], meta: { name: 'Carro' } }
    /**
     * Find zero or one Carro that matches the filter.
     * @param {CarroFindUniqueArgs} args - Arguments to find a Carro
     * @example
     * // Get one Carro
     * const carro = await prisma.carro.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CarroFindUniqueArgs>(args: SelectSubset<T, CarroFindUniqueArgs<ExtArgs>>): Prisma__CarroClient<$Result.GetResult<Prisma.$CarroPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Carro that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CarroFindUniqueOrThrowArgs} args - Arguments to find a Carro
     * @example
     * // Get one Carro
     * const carro = await prisma.carro.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CarroFindUniqueOrThrowArgs>(args: SelectSubset<T, CarroFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CarroClient<$Result.GetResult<Prisma.$CarroPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Carro that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CarroFindFirstArgs} args - Arguments to find a Carro
     * @example
     * // Get one Carro
     * const carro = await prisma.carro.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CarroFindFirstArgs>(args?: SelectSubset<T, CarroFindFirstArgs<ExtArgs>>): Prisma__CarroClient<$Result.GetResult<Prisma.$CarroPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Carro that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CarroFindFirstOrThrowArgs} args - Arguments to find a Carro
     * @example
     * // Get one Carro
     * const carro = await prisma.carro.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CarroFindFirstOrThrowArgs>(args?: SelectSubset<T, CarroFindFirstOrThrowArgs<ExtArgs>>): Prisma__CarroClient<$Result.GetResult<Prisma.$CarroPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Carros that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CarroFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Carros
     * const carros = await prisma.carro.findMany()
     * 
     * // Get first 10 Carros
     * const carros = await prisma.carro.findMany({ take: 10 })
     * 
     * // Only select the `idcarro`
     * const carroWithIdcarroOnly = await prisma.carro.findMany({ select: { idcarro: true } })
     * 
     */
    findMany<T extends CarroFindManyArgs>(args?: SelectSubset<T, CarroFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CarroPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Carro.
     * @param {CarroCreateArgs} args - Arguments to create a Carro.
     * @example
     * // Create one Carro
     * const Carro = await prisma.carro.create({
     *   data: {
     *     // ... data to create a Carro
     *   }
     * })
     * 
     */
    create<T extends CarroCreateArgs>(args: SelectSubset<T, CarroCreateArgs<ExtArgs>>): Prisma__CarroClient<$Result.GetResult<Prisma.$CarroPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Carros.
     * @param {CarroCreateManyArgs} args - Arguments to create many Carros.
     * @example
     * // Create many Carros
     * const carro = await prisma.carro.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CarroCreateManyArgs>(args?: SelectSubset<T, CarroCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Carros and returns the data saved in the database.
     * @param {CarroCreateManyAndReturnArgs} args - Arguments to create many Carros.
     * @example
     * // Create many Carros
     * const carro = await prisma.carro.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Carros and only return the `idcarro`
     * const carroWithIdcarroOnly = await prisma.carro.createManyAndReturn({
     *   select: { idcarro: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CarroCreateManyAndReturnArgs>(args?: SelectSubset<T, CarroCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CarroPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Carro.
     * @param {CarroDeleteArgs} args - Arguments to delete one Carro.
     * @example
     * // Delete one Carro
     * const Carro = await prisma.carro.delete({
     *   where: {
     *     // ... filter to delete one Carro
     *   }
     * })
     * 
     */
    delete<T extends CarroDeleteArgs>(args: SelectSubset<T, CarroDeleteArgs<ExtArgs>>): Prisma__CarroClient<$Result.GetResult<Prisma.$CarroPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Carro.
     * @param {CarroUpdateArgs} args - Arguments to update one Carro.
     * @example
     * // Update one Carro
     * const carro = await prisma.carro.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CarroUpdateArgs>(args: SelectSubset<T, CarroUpdateArgs<ExtArgs>>): Prisma__CarroClient<$Result.GetResult<Prisma.$CarroPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Carros.
     * @param {CarroDeleteManyArgs} args - Arguments to filter Carros to delete.
     * @example
     * // Delete a few Carros
     * const { count } = await prisma.carro.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CarroDeleteManyArgs>(args?: SelectSubset<T, CarroDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Carros.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CarroUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Carros
     * const carro = await prisma.carro.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CarroUpdateManyArgs>(args: SelectSubset<T, CarroUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Carros and returns the data updated in the database.
     * @param {CarroUpdateManyAndReturnArgs} args - Arguments to update many Carros.
     * @example
     * // Update many Carros
     * const carro = await prisma.carro.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Carros and only return the `idcarro`
     * const carroWithIdcarroOnly = await prisma.carro.updateManyAndReturn({
     *   select: { idcarro: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CarroUpdateManyAndReturnArgs>(args: SelectSubset<T, CarroUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CarroPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Carro.
     * @param {CarroUpsertArgs} args - Arguments to update or create a Carro.
     * @example
     * // Update or create a Carro
     * const carro = await prisma.carro.upsert({
     *   create: {
     *     // ... data to create a Carro
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Carro we want to update
     *   }
     * })
     */
    upsert<T extends CarroUpsertArgs>(args: SelectSubset<T, CarroUpsertArgs<ExtArgs>>): Prisma__CarroClient<$Result.GetResult<Prisma.$CarroPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Carros.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CarroCountArgs} args - Arguments to filter Carros to count.
     * @example
     * // Count the number of Carros
     * const count = await prisma.carro.count({
     *   where: {
     *     // ... the filter for the Carros we want to count
     *   }
     * })
    **/
    count<T extends CarroCountArgs>(
      args?: Subset<T, CarroCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CarroCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Carro.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CarroAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CarroAggregateArgs>(args: Subset<T, CarroAggregateArgs>): Prisma.PrismaPromise<GetCarroAggregateType<T>>

    /**
     * Group by Carro.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CarroGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CarroGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CarroGroupByArgs['orderBy'] }
        : { orderBy?: CarroGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CarroGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCarroGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Carro model
   */
  readonly fields: CarroFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Carro.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CarroClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    pessoas<T extends Carro$pessoasArgs<ExtArgs> = {}>(args?: Subset<T, Carro$pessoasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PessoaPorCarroPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Carro model
   */
  interface CarroFieldRefs {
    readonly idcarro: FieldRef<"Carro", 'Int'>
    readonly modelo: FieldRef<"Carro", 'String'>
    readonly marca: FieldRef<"Carro", 'String'>
    readonly ano: FieldRef<"Carro", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Carro findUnique
   */
  export type CarroFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Carro
     */
    select?: CarroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Carro
     */
    omit?: CarroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CarroInclude<ExtArgs> | null
    /**
     * Filter, which Carro to fetch.
     */
    where: CarroWhereUniqueInput
  }

  /**
   * Carro findUniqueOrThrow
   */
  export type CarroFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Carro
     */
    select?: CarroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Carro
     */
    omit?: CarroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CarroInclude<ExtArgs> | null
    /**
     * Filter, which Carro to fetch.
     */
    where: CarroWhereUniqueInput
  }

  /**
   * Carro findFirst
   */
  export type CarroFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Carro
     */
    select?: CarroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Carro
     */
    omit?: CarroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CarroInclude<ExtArgs> | null
    /**
     * Filter, which Carro to fetch.
     */
    where?: CarroWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Carros to fetch.
     */
    orderBy?: CarroOrderByWithRelationInput | CarroOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Carros.
     */
    cursor?: CarroWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Carros from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Carros.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Carros.
     */
    distinct?: CarroScalarFieldEnum | CarroScalarFieldEnum[]
  }

  /**
   * Carro findFirstOrThrow
   */
  export type CarroFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Carro
     */
    select?: CarroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Carro
     */
    omit?: CarroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CarroInclude<ExtArgs> | null
    /**
     * Filter, which Carro to fetch.
     */
    where?: CarroWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Carros to fetch.
     */
    orderBy?: CarroOrderByWithRelationInput | CarroOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Carros.
     */
    cursor?: CarroWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Carros from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Carros.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Carros.
     */
    distinct?: CarroScalarFieldEnum | CarroScalarFieldEnum[]
  }

  /**
   * Carro findMany
   */
  export type CarroFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Carro
     */
    select?: CarroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Carro
     */
    omit?: CarroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CarroInclude<ExtArgs> | null
    /**
     * Filter, which Carros to fetch.
     */
    where?: CarroWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Carros to fetch.
     */
    orderBy?: CarroOrderByWithRelationInput | CarroOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Carros.
     */
    cursor?: CarroWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Carros from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Carros.
     */
    skip?: number
    distinct?: CarroScalarFieldEnum | CarroScalarFieldEnum[]
  }

  /**
   * Carro create
   */
  export type CarroCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Carro
     */
    select?: CarroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Carro
     */
    omit?: CarroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CarroInclude<ExtArgs> | null
    /**
     * The data needed to create a Carro.
     */
    data: XOR<CarroCreateInput, CarroUncheckedCreateInput>
  }

  /**
   * Carro createMany
   */
  export type CarroCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Carros.
     */
    data: CarroCreateManyInput | CarroCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Carro createManyAndReturn
   */
  export type CarroCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Carro
     */
    select?: CarroSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Carro
     */
    omit?: CarroOmit<ExtArgs> | null
    /**
     * The data used to create many Carros.
     */
    data: CarroCreateManyInput | CarroCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Carro update
   */
  export type CarroUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Carro
     */
    select?: CarroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Carro
     */
    omit?: CarroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CarroInclude<ExtArgs> | null
    /**
     * The data needed to update a Carro.
     */
    data: XOR<CarroUpdateInput, CarroUncheckedUpdateInput>
    /**
     * Choose, which Carro to update.
     */
    where: CarroWhereUniqueInput
  }

  /**
   * Carro updateMany
   */
  export type CarroUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Carros.
     */
    data: XOR<CarroUpdateManyMutationInput, CarroUncheckedUpdateManyInput>
    /**
     * Filter which Carros to update
     */
    where?: CarroWhereInput
    /**
     * Limit how many Carros to update.
     */
    limit?: number
  }

  /**
   * Carro updateManyAndReturn
   */
  export type CarroUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Carro
     */
    select?: CarroSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Carro
     */
    omit?: CarroOmit<ExtArgs> | null
    /**
     * The data used to update Carros.
     */
    data: XOR<CarroUpdateManyMutationInput, CarroUncheckedUpdateManyInput>
    /**
     * Filter which Carros to update
     */
    where?: CarroWhereInput
    /**
     * Limit how many Carros to update.
     */
    limit?: number
  }

  /**
   * Carro upsert
   */
  export type CarroUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Carro
     */
    select?: CarroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Carro
     */
    omit?: CarroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CarroInclude<ExtArgs> | null
    /**
     * The filter to search for the Carro to update in case it exists.
     */
    where: CarroWhereUniqueInput
    /**
     * In case the Carro found by the `where` argument doesn't exist, create a new Carro with this data.
     */
    create: XOR<CarroCreateInput, CarroUncheckedCreateInput>
    /**
     * In case the Carro was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CarroUpdateInput, CarroUncheckedUpdateInput>
  }

  /**
   * Carro delete
   */
  export type CarroDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Carro
     */
    select?: CarroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Carro
     */
    omit?: CarroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CarroInclude<ExtArgs> | null
    /**
     * Filter which Carro to delete.
     */
    where: CarroWhereUniqueInput
  }

  /**
   * Carro deleteMany
   */
  export type CarroDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Carros to delete
     */
    where?: CarroWhereInput
    /**
     * Limit how many Carros to delete.
     */
    limit?: number
  }

  /**
   * Carro.pessoas
   */
  export type Carro$pessoasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PessoaPorCarro
     */
    select?: PessoaPorCarroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PessoaPorCarro
     */
    omit?: PessoaPorCarroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PessoaPorCarroInclude<ExtArgs> | null
    where?: PessoaPorCarroWhereInput
    orderBy?: PessoaPorCarroOrderByWithRelationInput | PessoaPorCarroOrderByWithRelationInput[]
    cursor?: PessoaPorCarroWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PessoaPorCarroScalarFieldEnum | PessoaPorCarroScalarFieldEnum[]
  }

  /**
   * Carro without action
   */
  export type CarroDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Carro
     */
    select?: CarroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Carro
     */
    omit?: CarroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CarroInclude<ExtArgs> | null
  }


  /**
   * Model PessoaPorCarro
   */

  export type AggregatePessoaPorCarro = {
    _count: PessoaPorCarroCountAggregateOutputType | null
    _avg: PessoaPorCarroAvgAggregateOutputType | null
    _sum: PessoaPorCarroSumAggregateOutputType | null
    _min: PessoaPorCarroMinAggregateOutputType | null
    _max: PessoaPorCarroMaxAggregateOutputType | null
  }

  export type PessoaPorCarroAvgAggregateOutputType = {
    idpessoa: number | null
    idcarro: number | null
  }

  export type PessoaPorCarroSumAggregateOutputType = {
    idpessoa: number | null
    idcarro: number | null
  }

  export type PessoaPorCarroMinAggregateOutputType = {
    idpessoa: number | null
    idcarro: number | null
  }

  export type PessoaPorCarroMaxAggregateOutputType = {
    idpessoa: number | null
    idcarro: number | null
  }

  export type PessoaPorCarroCountAggregateOutputType = {
    idpessoa: number
    idcarro: number
    _all: number
  }


  export type PessoaPorCarroAvgAggregateInputType = {
    idpessoa?: true
    idcarro?: true
  }

  export type PessoaPorCarroSumAggregateInputType = {
    idpessoa?: true
    idcarro?: true
  }

  export type PessoaPorCarroMinAggregateInputType = {
    idpessoa?: true
    idcarro?: true
  }

  export type PessoaPorCarroMaxAggregateInputType = {
    idpessoa?: true
    idcarro?: true
  }

  export type PessoaPorCarroCountAggregateInputType = {
    idpessoa?: true
    idcarro?: true
    _all?: true
  }

  export type PessoaPorCarroAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PessoaPorCarro to aggregate.
     */
    where?: PessoaPorCarroWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PessoaPorCarros to fetch.
     */
    orderBy?: PessoaPorCarroOrderByWithRelationInput | PessoaPorCarroOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PessoaPorCarroWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PessoaPorCarros from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PessoaPorCarros.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PessoaPorCarros
    **/
    _count?: true | PessoaPorCarroCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PessoaPorCarroAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PessoaPorCarroSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PessoaPorCarroMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PessoaPorCarroMaxAggregateInputType
  }

  export type GetPessoaPorCarroAggregateType<T extends PessoaPorCarroAggregateArgs> = {
        [P in keyof T & keyof AggregatePessoaPorCarro]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePessoaPorCarro[P]>
      : GetScalarType<T[P], AggregatePessoaPorCarro[P]>
  }




  export type PessoaPorCarroGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PessoaPorCarroWhereInput
    orderBy?: PessoaPorCarroOrderByWithAggregationInput | PessoaPorCarroOrderByWithAggregationInput[]
    by: PessoaPorCarroScalarFieldEnum[] | PessoaPorCarroScalarFieldEnum
    having?: PessoaPorCarroScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PessoaPorCarroCountAggregateInputType | true
    _avg?: PessoaPorCarroAvgAggregateInputType
    _sum?: PessoaPorCarroSumAggregateInputType
    _min?: PessoaPorCarroMinAggregateInputType
    _max?: PessoaPorCarroMaxAggregateInputType
  }

  export type PessoaPorCarroGroupByOutputType = {
    idpessoa: number
    idcarro: number
    _count: PessoaPorCarroCountAggregateOutputType | null
    _avg: PessoaPorCarroAvgAggregateOutputType | null
    _sum: PessoaPorCarroSumAggregateOutputType | null
    _min: PessoaPorCarroMinAggregateOutputType | null
    _max: PessoaPorCarroMaxAggregateOutputType | null
  }

  type GetPessoaPorCarroGroupByPayload<T extends PessoaPorCarroGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PessoaPorCarroGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PessoaPorCarroGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PessoaPorCarroGroupByOutputType[P]>
            : GetScalarType<T[P], PessoaPorCarroGroupByOutputType[P]>
        }
      >
    >


  export type PessoaPorCarroSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    idpessoa?: boolean
    idcarro?: boolean
    pessoa?: boolean | PessoaDefaultArgs<ExtArgs>
    carro?: boolean | CarroDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["pessoaPorCarro"]>

  export type PessoaPorCarroSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    idpessoa?: boolean
    idcarro?: boolean
    pessoa?: boolean | PessoaDefaultArgs<ExtArgs>
    carro?: boolean | CarroDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["pessoaPorCarro"]>

  export type PessoaPorCarroSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    idpessoa?: boolean
    idcarro?: boolean
    pessoa?: boolean | PessoaDefaultArgs<ExtArgs>
    carro?: boolean | CarroDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["pessoaPorCarro"]>

  export type PessoaPorCarroSelectScalar = {
    idpessoa?: boolean
    idcarro?: boolean
  }

  export type PessoaPorCarroOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"idpessoa" | "idcarro", ExtArgs["result"]["pessoaPorCarro"]>
  export type PessoaPorCarroInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pessoa?: boolean | PessoaDefaultArgs<ExtArgs>
    carro?: boolean | CarroDefaultArgs<ExtArgs>
  }
  export type PessoaPorCarroIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pessoa?: boolean | PessoaDefaultArgs<ExtArgs>
    carro?: boolean | CarroDefaultArgs<ExtArgs>
  }
  export type PessoaPorCarroIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pessoa?: boolean | PessoaDefaultArgs<ExtArgs>
    carro?: boolean | CarroDefaultArgs<ExtArgs>
  }

  export type $PessoaPorCarroPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PessoaPorCarro"
    objects: {
      pessoa: Prisma.$PessoaPayload<ExtArgs>
      carro: Prisma.$CarroPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      idpessoa: number
      idcarro: number
    }, ExtArgs["result"]["pessoaPorCarro"]>
    composites: {}
  }

  type PessoaPorCarroGetPayload<S extends boolean | null | undefined | PessoaPorCarroDefaultArgs> = $Result.GetResult<Prisma.$PessoaPorCarroPayload, S>

  type PessoaPorCarroCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PessoaPorCarroFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PessoaPorCarroCountAggregateInputType | true
    }

  export interface PessoaPorCarroDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PessoaPorCarro'], meta: { name: 'PessoaPorCarro' } }
    /**
     * Find zero or one PessoaPorCarro that matches the filter.
     * @param {PessoaPorCarroFindUniqueArgs} args - Arguments to find a PessoaPorCarro
     * @example
     * // Get one PessoaPorCarro
     * const pessoaPorCarro = await prisma.pessoaPorCarro.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PessoaPorCarroFindUniqueArgs>(args: SelectSubset<T, PessoaPorCarroFindUniqueArgs<ExtArgs>>): Prisma__PessoaPorCarroClient<$Result.GetResult<Prisma.$PessoaPorCarroPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PessoaPorCarro that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PessoaPorCarroFindUniqueOrThrowArgs} args - Arguments to find a PessoaPorCarro
     * @example
     * // Get one PessoaPorCarro
     * const pessoaPorCarro = await prisma.pessoaPorCarro.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PessoaPorCarroFindUniqueOrThrowArgs>(args: SelectSubset<T, PessoaPorCarroFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PessoaPorCarroClient<$Result.GetResult<Prisma.$PessoaPorCarroPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PessoaPorCarro that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PessoaPorCarroFindFirstArgs} args - Arguments to find a PessoaPorCarro
     * @example
     * // Get one PessoaPorCarro
     * const pessoaPorCarro = await prisma.pessoaPorCarro.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PessoaPorCarroFindFirstArgs>(args?: SelectSubset<T, PessoaPorCarroFindFirstArgs<ExtArgs>>): Prisma__PessoaPorCarroClient<$Result.GetResult<Prisma.$PessoaPorCarroPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PessoaPorCarro that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PessoaPorCarroFindFirstOrThrowArgs} args - Arguments to find a PessoaPorCarro
     * @example
     * // Get one PessoaPorCarro
     * const pessoaPorCarro = await prisma.pessoaPorCarro.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PessoaPorCarroFindFirstOrThrowArgs>(args?: SelectSubset<T, PessoaPorCarroFindFirstOrThrowArgs<ExtArgs>>): Prisma__PessoaPorCarroClient<$Result.GetResult<Prisma.$PessoaPorCarroPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PessoaPorCarros that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PessoaPorCarroFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PessoaPorCarros
     * const pessoaPorCarros = await prisma.pessoaPorCarro.findMany()
     * 
     * // Get first 10 PessoaPorCarros
     * const pessoaPorCarros = await prisma.pessoaPorCarro.findMany({ take: 10 })
     * 
     * // Only select the `idpessoa`
     * const pessoaPorCarroWithIdpessoaOnly = await prisma.pessoaPorCarro.findMany({ select: { idpessoa: true } })
     * 
     */
    findMany<T extends PessoaPorCarroFindManyArgs>(args?: SelectSubset<T, PessoaPorCarroFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PessoaPorCarroPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PessoaPorCarro.
     * @param {PessoaPorCarroCreateArgs} args - Arguments to create a PessoaPorCarro.
     * @example
     * // Create one PessoaPorCarro
     * const PessoaPorCarro = await prisma.pessoaPorCarro.create({
     *   data: {
     *     // ... data to create a PessoaPorCarro
     *   }
     * })
     * 
     */
    create<T extends PessoaPorCarroCreateArgs>(args: SelectSubset<T, PessoaPorCarroCreateArgs<ExtArgs>>): Prisma__PessoaPorCarroClient<$Result.GetResult<Prisma.$PessoaPorCarroPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PessoaPorCarros.
     * @param {PessoaPorCarroCreateManyArgs} args - Arguments to create many PessoaPorCarros.
     * @example
     * // Create many PessoaPorCarros
     * const pessoaPorCarro = await prisma.pessoaPorCarro.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PessoaPorCarroCreateManyArgs>(args?: SelectSubset<T, PessoaPorCarroCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PessoaPorCarros and returns the data saved in the database.
     * @param {PessoaPorCarroCreateManyAndReturnArgs} args - Arguments to create many PessoaPorCarros.
     * @example
     * // Create many PessoaPorCarros
     * const pessoaPorCarro = await prisma.pessoaPorCarro.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PessoaPorCarros and only return the `idpessoa`
     * const pessoaPorCarroWithIdpessoaOnly = await prisma.pessoaPorCarro.createManyAndReturn({
     *   select: { idpessoa: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PessoaPorCarroCreateManyAndReturnArgs>(args?: SelectSubset<T, PessoaPorCarroCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PessoaPorCarroPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PessoaPorCarro.
     * @param {PessoaPorCarroDeleteArgs} args - Arguments to delete one PessoaPorCarro.
     * @example
     * // Delete one PessoaPorCarro
     * const PessoaPorCarro = await prisma.pessoaPorCarro.delete({
     *   where: {
     *     // ... filter to delete one PessoaPorCarro
     *   }
     * })
     * 
     */
    delete<T extends PessoaPorCarroDeleteArgs>(args: SelectSubset<T, PessoaPorCarroDeleteArgs<ExtArgs>>): Prisma__PessoaPorCarroClient<$Result.GetResult<Prisma.$PessoaPorCarroPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PessoaPorCarro.
     * @param {PessoaPorCarroUpdateArgs} args - Arguments to update one PessoaPorCarro.
     * @example
     * // Update one PessoaPorCarro
     * const pessoaPorCarro = await prisma.pessoaPorCarro.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PessoaPorCarroUpdateArgs>(args: SelectSubset<T, PessoaPorCarroUpdateArgs<ExtArgs>>): Prisma__PessoaPorCarroClient<$Result.GetResult<Prisma.$PessoaPorCarroPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PessoaPorCarros.
     * @param {PessoaPorCarroDeleteManyArgs} args - Arguments to filter PessoaPorCarros to delete.
     * @example
     * // Delete a few PessoaPorCarros
     * const { count } = await prisma.pessoaPorCarro.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PessoaPorCarroDeleteManyArgs>(args?: SelectSubset<T, PessoaPorCarroDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PessoaPorCarros.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PessoaPorCarroUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PessoaPorCarros
     * const pessoaPorCarro = await prisma.pessoaPorCarro.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PessoaPorCarroUpdateManyArgs>(args: SelectSubset<T, PessoaPorCarroUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PessoaPorCarros and returns the data updated in the database.
     * @param {PessoaPorCarroUpdateManyAndReturnArgs} args - Arguments to update many PessoaPorCarros.
     * @example
     * // Update many PessoaPorCarros
     * const pessoaPorCarro = await prisma.pessoaPorCarro.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PessoaPorCarros and only return the `idpessoa`
     * const pessoaPorCarroWithIdpessoaOnly = await prisma.pessoaPorCarro.updateManyAndReturn({
     *   select: { idpessoa: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PessoaPorCarroUpdateManyAndReturnArgs>(args: SelectSubset<T, PessoaPorCarroUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PessoaPorCarroPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PessoaPorCarro.
     * @param {PessoaPorCarroUpsertArgs} args - Arguments to update or create a PessoaPorCarro.
     * @example
     * // Update or create a PessoaPorCarro
     * const pessoaPorCarro = await prisma.pessoaPorCarro.upsert({
     *   create: {
     *     // ... data to create a PessoaPorCarro
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PessoaPorCarro we want to update
     *   }
     * })
     */
    upsert<T extends PessoaPorCarroUpsertArgs>(args: SelectSubset<T, PessoaPorCarroUpsertArgs<ExtArgs>>): Prisma__PessoaPorCarroClient<$Result.GetResult<Prisma.$PessoaPorCarroPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PessoaPorCarros.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PessoaPorCarroCountArgs} args - Arguments to filter PessoaPorCarros to count.
     * @example
     * // Count the number of PessoaPorCarros
     * const count = await prisma.pessoaPorCarro.count({
     *   where: {
     *     // ... the filter for the PessoaPorCarros we want to count
     *   }
     * })
    **/
    count<T extends PessoaPorCarroCountArgs>(
      args?: Subset<T, PessoaPorCarroCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PessoaPorCarroCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PessoaPorCarro.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PessoaPorCarroAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PessoaPorCarroAggregateArgs>(args: Subset<T, PessoaPorCarroAggregateArgs>): Prisma.PrismaPromise<GetPessoaPorCarroAggregateType<T>>

    /**
     * Group by PessoaPorCarro.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PessoaPorCarroGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PessoaPorCarroGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PessoaPorCarroGroupByArgs['orderBy'] }
        : { orderBy?: PessoaPorCarroGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PessoaPorCarroGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPessoaPorCarroGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PessoaPorCarro model
   */
  readonly fields: PessoaPorCarroFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PessoaPorCarro.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PessoaPorCarroClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    pessoa<T extends PessoaDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PessoaDefaultArgs<ExtArgs>>): Prisma__PessoaClient<$Result.GetResult<Prisma.$PessoaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    carro<T extends CarroDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CarroDefaultArgs<ExtArgs>>): Prisma__CarroClient<$Result.GetResult<Prisma.$CarroPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PessoaPorCarro model
   */
  interface PessoaPorCarroFieldRefs {
    readonly idpessoa: FieldRef<"PessoaPorCarro", 'Int'>
    readonly idcarro: FieldRef<"PessoaPorCarro", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * PessoaPorCarro findUnique
   */
  export type PessoaPorCarroFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PessoaPorCarro
     */
    select?: PessoaPorCarroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PessoaPorCarro
     */
    omit?: PessoaPorCarroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PessoaPorCarroInclude<ExtArgs> | null
    /**
     * Filter, which PessoaPorCarro to fetch.
     */
    where: PessoaPorCarroWhereUniqueInput
  }

  /**
   * PessoaPorCarro findUniqueOrThrow
   */
  export type PessoaPorCarroFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PessoaPorCarro
     */
    select?: PessoaPorCarroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PessoaPorCarro
     */
    omit?: PessoaPorCarroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PessoaPorCarroInclude<ExtArgs> | null
    /**
     * Filter, which PessoaPorCarro to fetch.
     */
    where: PessoaPorCarroWhereUniqueInput
  }

  /**
   * PessoaPorCarro findFirst
   */
  export type PessoaPorCarroFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PessoaPorCarro
     */
    select?: PessoaPorCarroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PessoaPorCarro
     */
    omit?: PessoaPorCarroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PessoaPorCarroInclude<ExtArgs> | null
    /**
     * Filter, which PessoaPorCarro to fetch.
     */
    where?: PessoaPorCarroWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PessoaPorCarros to fetch.
     */
    orderBy?: PessoaPorCarroOrderByWithRelationInput | PessoaPorCarroOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PessoaPorCarros.
     */
    cursor?: PessoaPorCarroWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PessoaPorCarros from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PessoaPorCarros.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PessoaPorCarros.
     */
    distinct?: PessoaPorCarroScalarFieldEnum | PessoaPorCarroScalarFieldEnum[]
  }

  /**
   * PessoaPorCarro findFirstOrThrow
   */
  export type PessoaPorCarroFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PessoaPorCarro
     */
    select?: PessoaPorCarroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PessoaPorCarro
     */
    omit?: PessoaPorCarroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PessoaPorCarroInclude<ExtArgs> | null
    /**
     * Filter, which PessoaPorCarro to fetch.
     */
    where?: PessoaPorCarroWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PessoaPorCarros to fetch.
     */
    orderBy?: PessoaPorCarroOrderByWithRelationInput | PessoaPorCarroOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PessoaPorCarros.
     */
    cursor?: PessoaPorCarroWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PessoaPorCarros from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PessoaPorCarros.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PessoaPorCarros.
     */
    distinct?: PessoaPorCarroScalarFieldEnum | PessoaPorCarroScalarFieldEnum[]
  }

  /**
   * PessoaPorCarro findMany
   */
  export type PessoaPorCarroFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PessoaPorCarro
     */
    select?: PessoaPorCarroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PessoaPorCarro
     */
    omit?: PessoaPorCarroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PessoaPorCarroInclude<ExtArgs> | null
    /**
     * Filter, which PessoaPorCarros to fetch.
     */
    where?: PessoaPorCarroWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PessoaPorCarros to fetch.
     */
    orderBy?: PessoaPorCarroOrderByWithRelationInput | PessoaPorCarroOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PessoaPorCarros.
     */
    cursor?: PessoaPorCarroWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PessoaPorCarros from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PessoaPorCarros.
     */
    skip?: number
    distinct?: PessoaPorCarroScalarFieldEnum | PessoaPorCarroScalarFieldEnum[]
  }

  /**
   * PessoaPorCarro create
   */
  export type PessoaPorCarroCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PessoaPorCarro
     */
    select?: PessoaPorCarroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PessoaPorCarro
     */
    omit?: PessoaPorCarroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PessoaPorCarroInclude<ExtArgs> | null
    /**
     * The data needed to create a PessoaPorCarro.
     */
    data: XOR<PessoaPorCarroCreateInput, PessoaPorCarroUncheckedCreateInput>
  }

  /**
   * PessoaPorCarro createMany
   */
  export type PessoaPorCarroCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PessoaPorCarros.
     */
    data: PessoaPorCarroCreateManyInput | PessoaPorCarroCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PessoaPorCarro createManyAndReturn
   */
  export type PessoaPorCarroCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PessoaPorCarro
     */
    select?: PessoaPorCarroSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PessoaPorCarro
     */
    omit?: PessoaPorCarroOmit<ExtArgs> | null
    /**
     * The data used to create many PessoaPorCarros.
     */
    data: PessoaPorCarroCreateManyInput | PessoaPorCarroCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PessoaPorCarroIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PessoaPorCarro update
   */
  export type PessoaPorCarroUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PessoaPorCarro
     */
    select?: PessoaPorCarroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PessoaPorCarro
     */
    omit?: PessoaPorCarroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PessoaPorCarroInclude<ExtArgs> | null
    /**
     * The data needed to update a PessoaPorCarro.
     */
    data: XOR<PessoaPorCarroUpdateInput, PessoaPorCarroUncheckedUpdateInput>
    /**
     * Choose, which PessoaPorCarro to update.
     */
    where: PessoaPorCarroWhereUniqueInput
  }

  /**
   * PessoaPorCarro updateMany
   */
  export type PessoaPorCarroUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PessoaPorCarros.
     */
    data: XOR<PessoaPorCarroUpdateManyMutationInput, PessoaPorCarroUncheckedUpdateManyInput>
    /**
     * Filter which PessoaPorCarros to update
     */
    where?: PessoaPorCarroWhereInput
    /**
     * Limit how many PessoaPorCarros to update.
     */
    limit?: number
  }

  /**
   * PessoaPorCarro updateManyAndReturn
   */
  export type PessoaPorCarroUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PessoaPorCarro
     */
    select?: PessoaPorCarroSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PessoaPorCarro
     */
    omit?: PessoaPorCarroOmit<ExtArgs> | null
    /**
     * The data used to update PessoaPorCarros.
     */
    data: XOR<PessoaPorCarroUpdateManyMutationInput, PessoaPorCarroUncheckedUpdateManyInput>
    /**
     * Filter which PessoaPorCarros to update
     */
    where?: PessoaPorCarroWhereInput
    /**
     * Limit how many PessoaPorCarros to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PessoaPorCarroIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * PessoaPorCarro upsert
   */
  export type PessoaPorCarroUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PessoaPorCarro
     */
    select?: PessoaPorCarroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PessoaPorCarro
     */
    omit?: PessoaPorCarroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PessoaPorCarroInclude<ExtArgs> | null
    /**
     * The filter to search for the PessoaPorCarro to update in case it exists.
     */
    where: PessoaPorCarroWhereUniqueInput
    /**
     * In case the PessoaPorCarro found by the `where` argument doesn't exist, create a new PessoaPorCarro with this data.
     */
    create: XOR<PessoaPorCarroCreateInput, PessoaPorCarroUncheckedCreateInput>
    /**
     * In case the PessoaPorCarro was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PessoaPorCarroUpdateInput, PessoaPorCarroUncheckedUpdateInput>
  }

  /**
   * PessoaPorCarro delete
   */
  export type PessoaPorCarroDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PessoaPorCarro
     */
    select?: PessoaPorCarroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PessoaPorCarro
     */
    omit?: PessoaPorCarroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PessoaPorCarroInclude<ExtArgs> | null
    /**
     * Filter which PessoaPorCarro to delete.
     */
    where: PessoaPorCarroWhereUniqueInput
  }

  /**
   * PessoaPorCarro deleteMany
   */
  export type PessoaPorCarroDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PessoaPorCarros to delete
     */
    where?: PessoaPorCarroWhereInput
    /**
     * Limit how many PessoaPorCarros to delete.
     */
    limit?: number
  }

  /**
   * PessoaPorCarro without action
   */
  export type PessoaPorCarroDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PessoaPorCarro
     */
    select?: PessoaPorCarroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PessoaPorCarro
     */
    omit?: PessoaPorCarroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PessoaPorCarroInclude<ExtArgs> | null
  }


  /**
   * Model Telefone
   */

  export type AggregateTelefone = {
    _count: TelefoneCountAggregateOutputType | null
    _avg: TelefoneAvgAggregateOutputType | null
    _sum: TelefoneSumAggregateOutputType | null
    _min: TelefoneMinAggregateOutputType | null
    _max: TelefoneMaxAggregateOutputType | null
  }

  export type TelefoneAvgAggregateOutputType = {
    idtelefone: number | null
    idpessoa: number | null
  }

  export type TelefoneSumAggregateOutputType = {
    idtelefone: number | null
    idpessoa: number | null
  }

  export type TelefoneMinAggregateOutputType = {
    idtelefone: number | null
    idpessoa: number | null
    numero: string | null
  }

  export type TelefoneMaxAggregateOutputType = {
    idtelefone: number | null
    idpessoa: number | null
    numero: string | null
  }

  export type TelefoneCountAggregateOutputType = {
    idtelefone: number
    idpessoa: number
    numero: number
    _all: number
  }


  export type TelefoneAvgAggregateInputType = {
    idtelefone?: true
    idpessoa?: true
  }

  export type TelefoneSumAggregateInputType = {
    idtelefone?: true
    idpessoa?: true
  }

  export type TelefoneMinAggregateInputType = {
    idtelefone?: true
    idpessoa?: true
    numero?: true
  }

  export type TelefoneMaxAggregateInputType = {
    idtelefone?: true
    idpessoa?: true
    numero?: true
  }

  export type TelefoneCountAggregateInputType = {
    idtelefone?: true
    idpessoa?: true
    numero?: true
    _all?: true
  }

  export type TelefoneAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Telefone to aggregate.
     */
    where?: TelefoneWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Telefones to fetch.
     */
    orderBy?: TelefoneOrderByWithRelationInput | TelefoneOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TelefoneWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Telefones from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Telefones.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Telefones
    **/
    _count?: true | TelefoneCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TelefoneAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TelefoneSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TelefoneMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TelefoneMaxAggregateInputType
  }

  export type GetTelefoneAggregateType<T extends TelefoneAggregateArgs> = {
        [P in keyof T & keyof AggregateTelefone]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTelefone[P]>
      : GetScalarType<T[P], AggregateTelefone[P]>
  }




  export type TelefoneGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TelefoneWhereInput
    orderBy?: TelefoneOrderByWithAggregationInput | TelefoneOrderByWithAggregationInput[]
    by: TelefoneScalarFieldEnum[] | TelefoneScalarFieldEnum
    having?: TelefoneScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TelefoneCountAggregateInputType | true
    _avg?: TelefoneAvgAggregateInputType
    _sum?: TelefoneSumAggregateInputType
    _min?: TelefoneMinAggregateInputType
    _max?: TelefoneMaxAggregateInputType
  }

  export type TelefoneGroupByOutputType = {
    idtelefone: number
    idpessoa: number
    numero: string
    _count: TelefoneCountAggregateOutputType | null
    _avg: TelefoneAvgAggregateOutputType | null
    _sum: TelefoneSumAggregateOutputType | null
    _min: TelefoneMinAggregateOutputType | null
    _max: TelefoneMaxAggregateOutputType | null
  }

  type GetTelefoneGroupByPayload<T extends TelefoneGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TelefoneGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TelefoneGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TelefoneGroupByOutputType[P]>
            : GetScalarType<T[P], TelefoneGroupByOutputType[P]>
        }
      >
    >


  export type TelefoneSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    idtelefone?: boolean
    idpessoa?: boolean
    numero?: boolean
    pessoa?: boolean | PessoaDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["telefone"]>

  export type TelefoneSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    idtelefone?: boolean
    idpessoa?: boolean
    numero?: boolean
    pessoa?: boolean | PessoaDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["telefone"]>

  export type TelefoneSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    idtelefone?: boolean
    idpessoa?: boolean
    numero?: boolean
    pessoa?: boolean | PessoaDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["telefone"]>

  export type TelefoneSelectScalar = {
    idtelefone?: boolean
    idpessoa?: boolean
    numero?: boolean
  }

  export type TelefoneOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"idtelefone" | "idpessoa" | "numero", ExtArgs["result"]["telefone"]>
  export type TelefoneInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pessoa?: boolean | PessoaDefaultArgs<ExtArgs>
  }
  export type TelefoneIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pessoa?: boolean | PessoaDefaultArgs<ExtArgs>
  }
  export type TelefoneIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pessoa?: boolean | PessoaDefaultArgs<ExtArgs>
  }

  export type $TelefonePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Telefone"
    objects: {
      pessoa: Prisma.$PessoaPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      idtelefone: number
      idpessoa: number
      numero: string
    }, ExtArgs["result"]["telefone"]>
    composites: {}
  }

  type TelefoneGetPayload<S extends boolean | null | undefined | TelefoneDefaultArgs> = $Result.GetResult<Prisma.$TelefonePayload, S>

  type TelefoneCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TelefoneFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TelefoneCountAggregateInputType | true
    }

  export interface TelefoneDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Telefone'], meta: { name: 'Telefone' } }
    /**
     * Find zero or one Telefone that matches the filter.
     * @param {TelefoneFindUniqueArgs} args - Arguments to find a Telefone
     * @example
     * // Get one Telefone
     * const telefone = await prisma.telefone.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TelefoneFindUniqueArgs>(args: SelectSubset<T, TelefoneFindUniqueArgs<ExtArgs>>): Prisma__TelefoneClient<$Result.GetResult<Prisma.$TelefonePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Telefone that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TelefoneFindUniqueOrThrowArgs} args - Arguments to find a Telefone
     * @example
     * // Get one Telefone
     * const telefone = await prisma.telefone.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TelefoneFindUniqueOrThrowArgs>(args: SelectSubset<T, TelefoneFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TelefoneClient<$Result.GetResult<Prisma.$TelefonePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Telefone that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TelefoneFindFirstArgs} args - Arguments to find a Telefone
     * @example
     * // Get one Telefone
     * const telefone = await prisma.telefone.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TelefoneFindFirstArgs>(args?: SelectSubset<T, TelefoneFindFirstArgs<ExtArgs>>): Prisma__TelefoneClient<$Result.GetResult<Prisma.$TelefonePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Telefone that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TelefoneFindFirstOrThrowArgs} args - Arguments to find a Telefone
     * @example
     * // Get one Telefone
     * const telefone = await prisma.telefone.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TelefoneFindFirstOrThrowArgs>(args?: SelectSubset<T, TelefoneFindFirstOrThrowArgs<ExtArgs>>): Prisma__TelefoneClient<$Result.GetResult<Prisma.$TelefonePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Telefones that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TelefoneFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Telefones
     * const telefones = await prisma.telefone.findMany()
     * 
     * // Get first 10 Telefones
     * const telefones = await prisma.telefone.findMany({ take: 10 })
     * 
     * // Only select the `idtelefone`
     * const telefoneWithIdtelefoneOnly = await prisma.telefone.findMany({ select: { idtelefone: true } })
     * 
     */
    findMany<T extends TelefoneFindManyArgs>(args?: SelectSubset<T, TelefoneFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TelefonePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Telefone.
     * @param {TelefoneCreateArgs} args - Arguments to create a Telefone.
     * @example
     * // Create one Telefone
     * const Telefone = await prisma.telefone.create({
     *   data: {
     *     // ... data to create a Telefone
     *   }
     * })
     * 
     */
    create<T extends TelefoneCreateArgs>(args: SelectSubset<T, TelefoneCreateArgs<ExtArgs>>): Prisma__TelefoneClient<$Result.GetResult<Prisma.$TelefonePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Telefones.
     * @param {TelefoneCreateManyArgs} args - Arguments to create many Telefones.
     * @example
     * // Create many Telefones
     * const telefone = await prisma.telefone.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TelefoneCreateManyArgs>(args?: SelectSubset<T, TelefoneCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Telefones and returns the data saved in the database.
     * @param {TelefoneCreateManyAndReturnArgs} args - Arguments to create many Telefones.
     * @example
     * // Create many Telefones
     * const telefone = await prisma.telefone.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Telefones and only return the `idtelefone`
     * const telefoneWithIdtelefoneOnly = await prisma.telefone.createManyAndReturn({
     *   select: { idtelefone: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TelefoneCreateManyAndReturnArgs>(args?: SelectSubset<T, TelefoneCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TelefonePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Telefone.
     * @param {TelefoneDeleteArgs} args - Arguments to delete one Telefone.
     * @example
     * // Delete one Telefone
     * const Telefone = await prisma.telefone.delete({
     *   where: {
     *     // ... filter to delete one Telefone
     *   }
     * })
     * 
     */
    delete<T extends TelefoneDeleteArgs>(args: SelectSubset<T, TelefoneDeleteArgs<ExtArgs>>): Prisma__TelefoneClient<$Result.GetResult<Prisma.$TelefonePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Telefone.
     * @param {TelefoneUpdateArgs} args - Arguments to update one Telefone.
     * @example
     * // Update one Telefone
     * const telefone = await prisma.telefone.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TelefoneUpdateArgs>(args: SelectSubset<T, TelefoneUpdateArgs<ExtArgs>>): Prisma__TelefoneClient<$Result.GetResult<Prisma.$TelefonePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Telefones.
     * @param {TelefoneDeleteManyArgs} args - Arguments to filter Telefones to delete.
     * @example
     * // Delete a few Telefones
     * const { count } = await prisma.telefone.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TelefoneDeleteManyArgs>(args?: SelectSubset<T, TelefoneDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Telefones.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TelefoneUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Telefones
     * const telefone = await prisma.telefone.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TelefoneUpdateManyArgs>(args: SelectSubset<T, TelefoneUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Telefones and returns the data updated in the database.
     * @param {TelefoneUpdateManyAndReturnArgs} args - Arguments to update many Telefones.
     * @example
     * // Update many Telefones
     * const telefone = await prisma.telefone.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Telefones and only return the `idtelefone`
     * const telefoneWithIdtelefoneOnly = await prisma.telefone.updateManyAndReturn({
     *   select: { idtelefone: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TelefoneUpdateManyAndReturnArgs>(args: SelectSubset<T, TelefoneUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TelefonePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Telefone.
     * @param {TelefoneUpsertArgs} args - Arguments to update or create a Telefone.
     * @example
     * // Update or create a Telefone
     * const telefone = await prisma.telefone.upsert({
     *   create: {
     *     // ... data to create a Telefone
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Telefone we want to update
     *   }
     * })
     */
    upsert<T extends TelefoneUpsertArgs>(args: SelectSubset<T, TelefoneUpsertArgs<ExtArgs>>): Prisma__TelefoneClient<$Result.GetResult<Prisma.$TelefonePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Telefones.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TelefoneCountArgs} args - Arguments to filter Telefones to count.
     * @example
     * // Count the number of Telefones
     * const count = await prisma.telefone.count({
     *   where: {
     *     // ... the filter for the Telefones we want to count
     *   }
     * })
    **/
    count<T extends TelefoneCountArgs>(
      args?: Subset<T, TelefoneCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TelefoneCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Telefone.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TelefoneAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TelefoneAggregateArgs>(args: Subset<T, TelefoneAggregateArgs>): Prisma.PrismaPromise<GetTelefoneAggregateType<T>>

    /**
     * Group by Telefone.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TelefoneGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TelefoneGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TelefoneGroupByArgs['orderBy'] }
        : { orderBy?: TelefoneGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TelefoneGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTelefoneGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Telefone model
   */
  readonly fields: TelefoneFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Telefone.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TelefoneClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    pessoa<T extends PessoaDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PessoaDefaultArgs<ExtArgs>>): Prisma__PessoaClient<$Result.GetResult<Prisma.$PessoaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Telefone model
   */
  interface TelefoneFieldRefs {
    readonly idtelefone: FieldRef<"Telefone", 'Int'>
    readonly idpessoa: FieldRef<"Telefone", 'Int'>
    readonly numero: FieldRef<"Telefone", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Telefone findUnique
   */
  export type TelefoneFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Telefone
     */
    select?: TelefoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Telefone
     */
    omit?: TelefoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TelefoneInclude<ExtArgs> | null
    /**
     * Filter, which Telefone to fetch.
     */
    where: TelefoneWhereUniqueInput
  }

  /**
   * Telefone findUniqueOrThrow
   */
  export type TelefoneFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Telefone
     */
    select?: TelefoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Telefone
     */
    omit?: TelefoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TelefoneInclude<ExtArgs> | null
    /**
     * Filter, which Telefone to fetch.
     */
    where: TelefoneWhereUniqueInput
  }

  /**
   * Telefone findFirst
   */
  export type TelefoneFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Telefone
     */
    select?: TelefoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Telefone
     */
    omit?: TelefoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TelefoneInclude<ExtArgs> | null
    /**
     * Filter, which Telefone to fetch.
     */
    where?: TelefoneWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Telefones to fetch.
     */
    orderBy?: TelefoneOrderByWithRelationInput | TelefoneOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Telefones.
     */
    cursor?: TelefoneWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Telefones from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Telefones.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Telefones.
     */
    distinct?: TelefoneScalarFieldEnum | TelefoneScalarFieldEnum[]
  }

  /**
   * Telefone findFirstOrThrow
   */
  export type TelefoneFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Telefone
     */
    select?: TelefoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Telefone
     */
    omit?: TelefoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TelefoneInclude<ExtArgs> | null
    /**
     * Filter, which Telefone to fetch.
     */
    where?: TelefoneWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Telefones to fetch.
     */
    orderBy?: TelefoneOrderByWithRelationInput | TelefoneOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Telefones.
     */
    cursor?: TelefoneWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Telefones from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Telefones.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Telefones.
     */
    distinct?: TelefoneScalarFieldEnum | TelefoneScalarFieldEnum[]
  }

  /**
   * Telefone findMany
   */
  export type TelefoneFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Telefone
     */
    select?: TelefoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Telefone
     */
    omit?: TelefoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TelefoneInclude<ExtArgs> | null
    /**
     * Filter, which Telefones to fetch.
     */
    where?: TelefoneWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Telefones to fetch.
     */
    orderBy?: TelefoneOrderByWithRelationInput | TelefoneOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Telefones.
     */
    cursor?: TelefoneWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Telefones from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Telefones.
     */
    skip?: number
    distinct?: TelefoneScalarFieldEnum | TelefoneScalarFieldEnum[]
  }

  /**
   * Telefone create
   */
  export type TelefoneCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Telefone
     */
    select?: TelefoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Telefone
     */
    omit?: TelefoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TelefoneInclude<ExtArgs> | null
    /**
     * The data needed to create a Telefone.
     */
    data: XOR<TelefoneCreateInput, TelefoneUncheckedCreateInput>
  }

  /**
   * Telefone createMany
   */
  export type TelefoneCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Telefones.
     */
    data: TelefoneCreateManyInput | TelefoneCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Telefone createManyAndReturn
   */
  export type TelefoneCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Telefone
     */
    select?: TelefoneSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Telefone
     */
    omit?: TelefoneOmit<ExtArgs> | null
    /**
     * The data used to create many Telefones.
     */
    data: TelefoneCreateManyInput | TelefoneCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TelefoneIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Telefone update
   */
  export type TelefoneUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Telefone
     */
    select?: TelefoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Telefone
     */
    omit?: TelefoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TelefoneInclude<ExtArgs> | null
    /**
     * The data needed to update a Telefone.
     */
    data: XOR<TelefoneUpdateInput, TelefoneUncheckedUpdateInput>
    /**
     * Choose, which Telefone to update.
     */
    where: TelefoneWhereUniqueInput
  }

  /**
   * Telefone updateMany
   */
  export type TelefoneUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Telefones.
     */
    data: XOR<TelefoneUpdateManyMutationInput, TelefoneUncheckedUpdateManyInput>
    /**
     * Filter which Telefones to update
     */
    where?: TelefoneWhereInput
    /**
     * Limit how many Telefones to update.
     */
    limit?: number
  }

  /**
   * Telefone updateManyAndReturn
   */
  export type TelefoneUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Telefone
     */
    select?: TelefoneSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Telefone
     */
    omit?: TelefoneOmit<ExtArgs> | null
    /**
     * The data used to update Telefones.
     */
    data: XOR<TelefoneUpdateManyMutationInput, TelefoneUncheckedUpdateManyInput>
    /**
     * Filter which Telefones to update
     */
    where?: TelefoneWhereInput
    /**
     * Limit how many Telefones to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TelefoneIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Telefone upsert
   */
  export type TelefoneUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Telefone
     */
    select?: TelefoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Telefone
     */
    omit?: TelefoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TelefoneInclude<ExtArgs> | null
    /**
     * The filter to search for the Telefone to update in case it exists.
     */
    where: TelefoneWhereUniqueInput
    /**
     * In case the Telefone found by the `where` argument doesn't exist, create a new Telefone with this data.
     */
    create: XOR<TelefoneCreateInput, TelefoneUncheckedCreateInput>
    /**
     * In case the Telefone was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TelefoneUpdateInput, TelefoneUncheckedUpdateInput>
  }

  /**
   * Telefone delete
   */
  export type TelefoneDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Telefone
     */
    select?: TelefoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Telefone
     */
    omit?: TelefoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TelefoneInclude<ExtArgs> | null
    /**
     * Filter which Telefone to delete.
     */
    where: TelefoneWhereUniqueInput
  }

  /**
   * Telefone deleteMany
   */
  export type TelefoneDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Telefones to delete
     */
    where?: TelefoneWhereInput
    /**
     * Limit how many Telefones to delete.
     */
    limit?: number
  }

  /**
   * Telefone without action
   */
  export type TelefoneDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Telefone
     */
    select?: TelefoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Telefone
     */
    omit?: TelefoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TelefoneInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const PessoaScalarFieldEnum: {
    idpessoa: 'idpessoa',
    nome: 'nome',
    email: 'email'
  };

  export type PessoaScalarFieldEnum = (typeof PessoaScalarFieldEnum)[keyof typeof PessoaScalarFieldEnum]


  export const CarroScalarFieldEnum: {
    idcarro: 'idcarro',
    modelo: 'modelo',
    marca: 'marca',
    ano: 'ano'
  };

  export type CarroScalarFieldEnum = (typeof CarroScalarFieldEnum)[keyof typeof CarroScalarFieldEnum]


  export const PessoaPorCarroScalarFieldEnum: {
    idpessoa: 'idpessoa',
    idcarro: 'idcarro'
  };

  export type PessoaPorCarroScalarFieldEnum = (typeof PessoaPorCarroScalarFieldEnum)[keyof typeof PessoaPorCarroScalarFieldEnum]


  export const TelefoneScalarFieldEnum: {
    idtelefone: 'idtelefone',
    idpessoa: 'idpessoa',
    numero: 'numero'
  };

  export type TelefoneScalarFieldEnum = (typeof TelefoneScalarFieldEnum)[keyof typeof TelefoneScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type PessoaWhereInput = {
    AND?: PessoaWhereInput | PessoaWhereInput[]
    OR?: PessoaWhereInput[]
    NOT?: PessoaWhereInput | PessoaWhereInput[]
    idpessoa?: IntFilter<"Pessoa"> | number
    nome?: StringFilter<"Pessoa"> | string
    email?: StringFilter<"Pessoa"> | string
    carros?: PessoaPorCarroListRelationFilter
    telefones?: TelefoneListRelationFilter
  }

  export type PessoaOrderByWithRelationInput = {
    idpessoa?: SortOrder
    nome?: SortOrder
    email?: SortOrder
    carros?: PessoaPorCarroOrderByRelationAggregateInput
    telefones?: TelefoneOrderByRelationAggregateInput
  }

  export type PessoaWhereUniqueInput = Prisma.AtLeast<{
    idpessoa?: number
    email?: string
    AND?: PessoaWhereInput | PessoaWhereInput[]
    OR?: PessoaWhereInput[]
    NOT?: PessoaWhereInput | PessoaWhereInput[]
    nome?: StringFilter<"Pessoa"> | string
    carros?: PessoaPorCarroListRelationFilter
    telefones?: TelefoneListRelationFilter
  }, "idpessoa" | "email">

  export type PessoaOrderByWithAggregationInput = {
    idpessoa?: SortOrder
    nome?: SortOrder
    email?: SortOrder
    _count?: PessoaCountOrderByAggregateInput
    _avg?: PessoaAvgOrderByAggregateInput
    _max?: PessoaMaxOrderByAggregateInput
    _min?: PessoaMinOrderByAggregateInput
    _sum?: PessoaSumOrderByAggregateInput
  }

  export type PessoaScalarWhereWithAggregatesInput = {
    AND?: PessoaScalarWhereWithAggregatesInput | PessoaScalarWhereWithAggregatesInput[]
    OR?: PessoaScalarWhereWithAggregatesInput[]
    NOT?: PessoaScalarWhereWithAggregatesInput | PessoaScalarWhereWithAggregatesInput[]
    idpessoa?: IntWithAggregatesFilter<"Pessoa"> | number
    nome?: StringWithAggregatesFilter<"Pessoa"> | string
    email?: StringWithAggregatesFilter<"Pessoa"> | string
  }

  export type CarroWhereInput = {
    AND?: CarroWhereInput | CarroWhereInput[]
    OR?: CarroWhereInput[]
    NOT?: CarroWhereInput | CarroWhereInput[]
    idcarro?: IntFilter<"Carro"> | number
    modelo?: StringFilter<"Carro"> | string
    marca?: StringFilter<"Carro"> | string
    ano?: IntFilter<"Carro"> | number
    pessoas?: PessoaPorCarroListRelationFilter
  }

  export type CarroOrderByWithRelationInput = {
    idcarro?: SortOrder
    modelo?: SortOrder
    marca?: SortOrder
    ano?: SortOrder
    pessoas?: PessoaPorCarroOrderByRelationAggregateInput
  }

  export type CarroWhereUniqueInput = Prisma.AtLeast<{
    idcarro?: number
    AND?: CarroWhereInput | CarroWhereInput[]
    OR?: CarroWhereInput[]
    NOT?: CarroWhereInput | CarroWhereInput[]
    modelo?: StringFilter<"Carro"> | string
    marca?: StringFilter<"Carro"> | string
    ano?: IntFilter<"Carro"> | number
    pessoas?: PessoaPorCarroListRelationFilter
  }, "idcarro">

  export type CarroOrderByWithAggregationInput = {
    idcarro?: SortOrder
    modelo?: SortOrder
    marca?: SortOrder
    ano?: SortOrder
    _count?: CarroCountOrderByAggregateInput
    _avg?: CarroAvgOrderByAggregateInput
    _max?: CarroMaxOrderByAggregateInput
    _min?: CarroMinOrderByAggregateInput
    _sum?: CarroSumOrderByAggregateInput
  }

  export type CarroScalarWhereWithAggregatesInput = {
    AND?: CarroScalarWhereWithAggregatesInput | CarroScalarWhereWithAggregatesInput[]
    OR?: CarroScalarWhereWithAggregatesInput[]
    NOT?: CarroScalarWhereWithAggregatesInput | CarroScalarWhereWithAggregatesInput[]
    idcarro?: IntWithAggregatesFilter<"Carro"> | number
    modelo?: StringWithAggregatesFilter<"Carro"> | string
    marca?: StringWithAggregatesFilter<"Carro"> | string
    ano?: IntWithAggregatesFilter<"Carro"> | number
  }

  export type PessoaPorCarroWhereInput = {
    AND?: PessoaPorCarroWhereInput | PessoaPorCarroWhereInput[]
    OR?: PessoaPorCarroWhereInput[]
    NOT?: PessoaPorCarroWhereInput | PessoaPorCarroWhereInput[]
    idpessoa?: IntFilter<"PessoaPorCarro"> | number
    idcarro?: IntFilter<"PessoaPorCarro"> | number
    pessoa?: XOR<PessoaScalarRelationFilter, PessoaWhereInput>
    carro?: XOR<CarroScalarRelationFilter, CarroWhereInput>
  }

  export type PessoaPorCarroOrderByWithRelationInput = {
    idpessoa?: SortOrder
    idcarro?: SortOrder
    pessoa?: PessoaOrderByWithRelationInput
    carro?: CarroOrderByWithRelationInput
  }

  export type PessoaPorCarroWhereUniqueInput = Prisma.AtLeast<{
    idpessoa_idcarro?: PessoaPorCarroIdpessoaIdcarroCompoundUniqueInput
    AND?: PessoaPorCarroWhereInput | PessoaPorCarroWhereInput[]
    OR?: PessoaPorCarroWhereInput[]
    NOT?: PessoaPorCarroWhereInput | PessoaPorCarroWhereInput[]
    idpessoa?: IntFilter<"PessoaPorCarro"> | number
    idcarro?: IntFilter<"PessoaPorCarro"> | number
    pessoa?: XOR<PessoaScalarRelationFilter, PessoaWhereInput>
    carro?: XOR<CarroScalarRelationFilter, CarroWhereInput>
  }, "idpessoa_idcarro">

  export type PessoaPorCarroOrderByWithAggregationInput = {
    idpessoa?: SortOrder
    idcarro?: SortOrder
    _count?: PessoaPorCarroCountOrderByAggregateInput
    _avg?: PessoaPorCarroAvgOrderByAggregateInput
    _max?: PessoaPorCarroMaxOrderByAggregateInput
    _min?: PessoaPorCarroMinOrderByAggregateInput
    _sum?: PessoaPorCarroSumOrderByAggregateInput
  }

  export type PessoaPorCarroScalarWhereWithAggregatesInput = {
    AND?: PessoaPorCarroScalarWhereWithAggregatesInput | PessoaPorCarroScalarWhereWithAggregatesInput[]
    OR?: PessoaPorCarroScalarWhereWithAggregatesInput[]
    NOT?: PessoaPorCarroScalarWhereWithAggregatesInput | PessoaPorCarroScalarWhereWithAggregatesInput[]
    idpessoa?: IntWithAggregatesFilter<"PessoaPorCarro"> | number
    idcarro?: IntWithAggregatesFilter<"PessoaPorCarro"> | number
  }

  export type TelefoneWhereInput = {
    AND?: TelefoneWhereInput | TelefoneWhereInput[]
    OR?: TelefoneWhereInput[]
    NOT?: TelefoneWhereInput | TelefoneWhereInput[]
    idtelefone?: IntFilter<"Telefone"> | number
    idpessoa?: IntFilter<"Telefone"> | number
    numero?: StringFilter<"Telefone"> | string
    pessoa?: XOR<PessoaScalarRelationFilter, PessoaWhereInput>
  }

  export type TelefoneOrderByWithRelationInput = {
    idtelefone?: SortOrder
    idpessoa?: SortOrder
    numero?: SortOrder
    pessoa?: PessoaOrderByWithRelationInput
  }

  export type TelefoneWhereUniqueInput = Prisma.AtLeast<{
    idtelefone?: number
    AND?: TelefoneWhereInput | TelefoneWhereInput[]
    OR?: TelefoneWhereInput[]
    NOT?: TelefoneWhereInput | TelefoneWhereInput[]
    idpessoa?: IntFilter<"Telefone"> | number
    numero?: StringFilter<"Telefone"> | string
    pessoa?: XOR<PessoaScalarRelationFilter, PessoaWhereInput>
  }, "idtelefone">

  export type TelefoneOrderByWithAggregationInput = {
    idtelefone?: SortOrder
    idpessoa?: SortOrder
    numero?: SortOrder
    _count?: TelefoneCountOrderByAggregateInput
    _avg?: TelefoneAvgOrderByAggregateInput
    _max?: TelefoneMaxOrderByAggregateInput
    _min?: TelefoneMinOrderByAggregateInput
    _sum?: TelefoneSumOrderByAggregateInput
  }

  export type TelefoneScalarWhereWithAggregatesInput = {
    AND?: TelefoneScalarWhereWithAggregatesInput | TelefoneScalarWhereWithAggregatesInput[]
    OR?: TelefoneScalarWhereWithAggregatesInput[]
    NOT?: TelefoneScalarWhereWithAggregatesInput | TelefoneScalarWhereWithAggregatesInput[]
    idtelefone?: IntWithAggregatesFilter<"Telefone"> | number
    idpessoa?: IntWithAggregatesFilter<"Telefone"> | number
    numero?: StringWithAggregatesFilter<"Telefone"> | string
  }

  export type PessoaCreateInput = {
    nome: string
    email: string
    carros?: PessoaPorCarroCreateNestedManyWithoutPessoaInput
    telefones?: TelefoneCreateNestedManyWithoutPessoaInput
  }

  export type PessoaUncheckedCreateInput = {
    idpessoa?: number
    nome: string
    email: string
    carros?: PessoaPorCarroUncheckedCreateNestedManyWithoutPessoaInput
    telefones?: TelefoneUncheckedCreateNestedManyWithoutPessoaInput
  }

  export type PessoaUpdateInput = {
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    carros?: PessoaPorCarroUpdateManyWithoutPessoaNestedInput
    telefones?: TelefoneUpdateManyWithoutPessoaNestedInput
  }

  export type PessoaUncheckedUpdateInput = {
    idpessoa?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    carros?: PessoaPorCarroUncheckedUpdateManyWithoutPessoaNestedInput
    telefones?: TelefoneUncheckedUpdateManyWithoutPessoaNestedInput
  }

  export type PessoaCreateManyInput = {
    idpessoa?: number
    nome: string
    email: string
  }

  export type PessoaUpdateManyMutationInput = {
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
  }

  export type PessoaUncheckedUpdateManyInput = {
    idpessoa?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
  }

  export type CarroCreateInput = {
    modelo: string
    marca: string
    ano: number
    pessoas?: PessoaPorCarroCreateNestedManyWithoutCarroInput
  }

  export type CarroUncheckedCreateInput = {
    idcarro?: number
    modelo: string
    marca: string
    ano: number
    pessoas?: PessoaPorCarroUncheckedCreateNestedManyWithoutCarroInput
  }

  export type CarroUpdateInput = {
    modelo?: StringFieldUpdateOperationsInput | string
    marca?: StringFieldUpdateOperationsInput | string
    ano?: IntFieldUpdateOperationsInput | number
    pessoas?: PessoaPorCarroUpdateManyWithoutCarroNestedInput
  }

  export type CarroUncheckedUpdateInput = {
    idcarro?: IntFieldUpdateOperationsInput | number
    modelo?: StringFieldUpdateOperationsInput | string
    marca?: StringFieldUpdateOperationsInput | string
    ano?: IntFieldUpdateOperationsInput | number
    pessoas?: PessoaPorCarroUncheckedUpdateManyWithoutCarroNestedInput
  }

  export type CarroCreateManyInput = {
    idcarro?: number
    modelo: string
    marca: string
    ano: number
  }

  export type CarroUpdateManyMutationInput = {
    modelo?: StringFieldUpdateOperationsInput | string
    marca?: StringFieldUpdateOperationsInput | string
    ano?: IntFieldUpdateOperationsInput | number
  }

  export type CarroUncheckedUpdateManyInput = {
    idcarro?: IntFieldUpdateOperationsInput | number
    modelo?: StringFieldUpdateOperationsInput | string
    marca?: StringFieldUpdateOperationsInput | string
    ano?: IntFieldUpdateOperationsInput | number
  }

  export type PessoaPorCarroCreateInput = {
    pessoa: PessoaCreateNestedOneWithoutCarrosInput
    carro: CarroCreateNestedOneWithoutPessoasInput
  }

  export type PessoaPorCarroUncheckedCreateInput = {
    idpessoa: number
    idcarro: number
  }

  export type PessoaPorCarroUpdateInput = {
    pessoa?: PessoaUpdateOneRequiredWithoutCarrosNestedInput
    carro?: CarroUpdateOneRequiredWithoutPessoasNestedInput
  }

  export type PessoaPorCarroUncheckedUpdateInput = {
    idpessoa?: IntFieldUpdateOperationsInput | number
    idcarro?: IntFieldUpdateOperationsInput | number
  }

  export type PessoaPorCarroCreateManyInput = {
    idpessoa: number
    idcarro: number
  }

  export type PessoaPorCarroUpdateManyMutationInput = {

  }

  export type PessoaPorCarroUncheckedUpdateManyInput = {
    idpessoa?: IntFieldUpdateOperationsInput | number
    idcarro?: IntFieldUpdateOperationsInput | number
  }

  export type TelefoneCreateInput = {
    numero: string
    pessoa: PessoaCreateNestedOneWithoutTelefonesInput
  }

  export type TelefoneUncheckedCreateInput = {
    idtelefone?: number
    idpessoa: number
    numero: string
  }

  export type TelefoneUpdateInput = {
    numero?: StringFieldUpdateOperationsInput | string
    pessoa?: PessoaUpdateOneRequiredWithoutTelefonesNestedInput
  }

  export type TelefoneUncheckedUpdateInput = {
    idtelefone?: IntFieldUpdateOperationsInput | number
    idpessoa?: IntFieldUpdateOperationsInput | number
    numero?: StringFieldUpdateOperationsInput | string
  }

  export type TelefoneCreateManyInput = {
    idtelefone?: number
    idpessoa: number
    numero: string
  }

  export type TelefoneUpdateManyMutationInput = {
    numero?: StringFieldUpdateOperationsInput | string
  }

  export type TelefoneUncheckedUpdateManyInput = {
    idtelefone?: IntFieldUpdateOperationsInput | number
    idpessoa?: IntFieldUpdateOperationsInput | number
    numero?: StringFieldUpdateOperationsInput | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type PessoaPorCarroListRelationFilter = {
    every?: PessoaPorCarroWhereInput
    some?: PessoaPorCarroWhereInput
    none?: PessoaPorCarroWhereInput
  }

  export type TelefoneListRelationFilter = {
    every?: TelefoneWhereInput
    some?: TelefoneWhereInput
    none?: TelefoneWhereInput
  }

  export type PessoaPorCarroOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TelefoneOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PessoaCountOrderByAggregateInput = {
    idpessoa?: SortOrder
    nome?: SortOrder
    email?: SortOrder
  }

  export type PessoaAvgOrderByAggregateInput = {
    idpessoa?: SortOrder
  }

  export type PessoaMaxOrderByAggregateInput = {
    idpessoa?: SortOrder
    nome?: SortOrder
    email?: SortOrder
  }

  export type PessoaMinOrderByAggregateInput = {
    idpessoa?: SortOrder
    nome?: SortOrder
    email?: SortOrder
  }

  export type PessoaSumOrderByAggregateInput = {
    idpessoa?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type CarroCountOrderByAggregateInput = {
    idcarro?: SortOrder
    modelo?: SortOrder
    marca?: SortOrder
    ano?: SortOrder
  }

  export type CarroAvgOrderByAggregateInput = {
    idcarro?: SortOrder
    ano?: SortOrder
  }

  export type CarroMaxOrderByAggregateInput = {
    idcarro?: SortOrder
    modelo?: SortOrder
    marca?: SortOrder
    ano?: SortOrder
  }

  export type CarroMinOrderByAggregateInput = {
    idcarro?: SortOrder
    modelo?: SortOrder
    marca?: SortOrder
    ano?: SortOrder
  }

  export type CarroSumOrderByAggregateInput = {
    idcarro?: SortOrder
    ano?: SortOrder
  }

  export type PessoaScalarRelationFilter = {
    is?: PessoaWhereInput
    isNot?: PessoaWhereInput
  }

  export type CarroScalarRelationFilter = {
    is?: CarroWhereInput
    isNot?: CarroWhereInput
  }

  export type PessoaPorCarroIdpessoaIdcarroCompoundUniqueInput = {
    idpessoa: number
    idcarro: number
  }

  export type PessoaPorCarroCountOrderByAggregateInput = {
    idpessoa?: SortOrder
    idcarro?: SortOrder
  }

  export type PessoaPorCarroAvgOrderByAggregateInput = {
    idpessoa?: SortOrder
    idcarro?: SortOrder
  }

  export type PessoaPorCarroMaxOrderByAggregateInput = {
    idpessoa?: SortOrder
    idcarro?: SortOrder
  }

  export type PessoaPorCarroMinOrderByAggregateInput = {
    idpessoa?: SortOrder
    idcarro?: SortOrder
  }

  export type PessoaPorCarroSumOrderByAggregateInput = {
    idpessoa?: SortOrder
    idcarro?: SortOrder
  }

  export type TelefoneCountOrderByAggregateInput = {
    idtelefone?: SortOrder
    idpessoa?: SortOrder
    numero?: SortOrder
  }

  export type TelefoneAvgOrderByAggregateInput = {
    idtelefone?: SortOrder
    idpessoa?: SortOrder
  }

  export type TelefoneMaxOrderByAggregateInput = {
    idtelefone?: SortOrder
    idpessoa?: SortOrder
    numero?: SortOrder
  }

  export type TelefoneMinOrderByAggregateInput = {
    idtelefone?: SortOrder
    idpessoa?: SortOrder
    numero?: SortOrder
  }

  export type TelefoneSumOrderByAggregateInput = {
    idtelefone?: SortOrder
    idpessoa?: SortOrder
  }

  export type PessoaPorCarroCreateNestedManyWithoutPessoaInput = {
    create?: XOR<PessoaPorCarroCreateWithoutPessoaInput, PessoaPorCarroUncheckedCreateWithoutPessoaInput> | PessoaPorCarroCreateWithoutPessoaInput[] | PessoaPorCarroUncheckedCreateWithoutPessoaInput[]
    connectOrCreate?: PessoaPorCarroCreateOrConnectWithoutPessoaInput | PessoaPorCarroCreateOrConnectWithoutPessoaInput[]
    createMany?: PessoaPorCarroCreateManyPessoaInputEnvelope
    connect?: PessoaPorCarroWhereUniqueInput | PessoaPorCarroWhereUniqueInput[]
  }

  export type TelefoneCreateNestedManyWithoutPessoaInput = {
    create?: XOR<TelefoneCreateWithoutPessoaInput, TelefoneUncheckedCreateWithoutPessoaInput> | TelefoneCreateWithoutPessoaInput[] | TelefoneUncheckedCreateWithoutPessoaInput[]
    connectOrCreate?: TelefoneCreateOrConnectWithoutPessoaInput | TelefoneCreateOrConnectWithoutPessoaInput[]
    createMany?: TelefoneCreateManyPessoaInputEnvelope
    connect?: TelefoneWhereUniqueInput | TelefoneWhereUniqueInput[]
  }

  export type PessoaPorCarroUncheckedCreateNestedManyWithoutPessoaInput = {
    create?: XOR<PessoaPorCarroCreateWithoutPessoaInput, PessoaPorCarroUncheckedCreateWithoutPessoaInput> | PessoaPorCarroCreateWithoutPessoaInput[] | PessoaPorCarroUncheckedCreateWithoutPessoaInput[]
    connectOrCreate?: PessoaPorCarroCreateOrConnectWithoutPessoaInput | PessoaPorCarroCreateOrConnectWithoutPessoaInput[]
    createMany?: PessoaPorCarroCreateManyPessoaInputEnvelope
    connect?: PessoaPorCarroWhereUniqueInput | PessoaPorCarroWhereUniqueInput[]
  }

  export type TelefoneUncheckedCreateNestedManyWithoutPessoaInput = {
    create?: XOR<TelefoneCreateWithoutPessoaInput, TelefoneUncheckedCreateWithoutPessoaInput> | TelefoneCreateWithoutPessoaInput[] | TelefoneUncheckedCreateWithoutPessoaInput[]
    connectOrCreate?: TelefoneCreateOrConnectWithoutPessoaInput | TelefoneCreateOrConnectWithoutPessoaInput[]
    createMany?: TelefoneCreateManyPessoaInputEnvelope
    connect?: TelefoneWhereUniqueInput | TelefoneWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type PessoaPorCarroUpdateManyWithoutPessoaNestedInput = {
    create?: XOR<PessoaPorCarroCreateWithoutPessoaInput, PessoaPorCarroUncheckedCreateWithoutPessoaInput> | PessoaPorCarroCreateWithoutPessoaInput[] | PessoaPorCarroUncheckedCreateWithoutPessoaInput[]
    connectOrCreate?: PessoaPorCarroCreateOrConnectWithoutPessoaInput | PessoaPorCarroCreateOrConnectWithoutPessoaInput[]
    upsert?: PessoaPorCarroUpsertWithWhereUniqueWithoutPessoaInput | PessoaPorCarroUpsertWithWhereUniqueWithoutPessoaInput[]
    createMany?: PessoaPorCarroCreateManyPessoaInputEnvelope
    set?: PessoaPorCarroWhereUniqueInput | PessoaPorCarroWhereUniqueInput[]
    disconnect?: PessoaPorCarroWhereUniqueInput | PessoaPorCarroWhereUniqueInput[]
    delete?: PessoaPorCarroWhereUniqueInput | PessoaPorCarroWhereUniqueInput[]
    connect?: PessoaPorCarroWhereUniqueInput | PessoaPorCarroWhereUniqueInput[]
    update?: PessoaPorCarroUpdateWithWhereUniqueWithoutPessoaInput | PessoaPorCarroUpdateWithWhereUniqueWithoutPessoaInput[]
    updateMany?: PessoaPorCarroUpdateManyWithWhereWithoutPessoaInput | PessoaPorCarroUpdateManyWithWhereWithoutPessoaInput[]
    deleteMany?: PessoaPorCarroScalarWhereInput | PessoaPorCarroScalarWhereInput[]
  }

  export type TelefoneUpdateManyWithoutPessoaNestedInput = {
    create?: XOR<TelefoneCreateWithoutPessoaInput, TelefoneUncheckedCreateWithoutPessoaInput> | TelefoneCreateWithoutPessoaInput[] | TelefoneUncheckedCreateWithoutPessoaInput[]
    connectOrCreate?: TelefoneCreateOrConnectWithoutPessoaInput | TelefoneCreateOrConnectWithoutPessoaInput[]
    upsert?: TelefoneUpsertWithWhereUniqueWithoutPessoaInput | TelefoneUpsertWithWhereUniqueWithoutPessoaInput[]
    createMany?: TelefoneCreateManyPessoaInputEnvelope
    set?: TelefoneWhereUniqueInput | TelefoneWhereUniqueInput[]
    disconnect?: TelefoneWhereUniqueInput | TelefoneWhereUniqueInput[]
    delete?: TelefoneWhereUniqueInput | TelefoneWhereUniqueInput[]
    connect?: TelefoneWhereUniqueInput | TelefoneWhereUniqueInput[]
    update?: TelefoneUpdateWithWhereUniqueWithoutPessoaInput | TelefoneUpdateWithWhereUniqueWithoutPessoaInput[]
    updateMany?: TelefoneUpdateManyWithWhereWithoutPessoaInput | TelefoneUpdateManyWithWhereWithoutPessoaInput[]
    deleteMany?: TelefoneScalarWhereInput | TelefoneScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type PessoaPorCarroUncheckedUpdateManyWithoutPessoaNestedInput = {
    create?: XOR<PessoaPorCarroCreateWithoutPessoaInput, PessoaPorCarroUncheckedCreateWithoutPessoaInput> | PessoaPorCarroCreateWithoutPessoaInput[] | PessoaPorCarroUncheckedCreateWithoutPessoaInput[]
    connectOrCreate?: PessoaPorCarroCreateOrConnectWithoutPessoaInput | PessoaPorCarroCreateOrConnectWithoutPessoaInput[]
    upsert?: PessoaPorCarroUpsertWithWhereUniqueWithoutPessoaInput | PessoaPorCarroUpsertWithWhereUniqueWithoutPessoaInput[]
    createMany?: PessoaPorCarroCreateManyPessoaInputEnvelope
    set?: PessoaPorCarroWhereUniqueInput | PessoaPorCarroWhereUniqueInput[]
    disconnect?: PessoaPorCarroWhereUniqueInput | PessoaPorCarroWhereUniqueInput[]
    delete?: PessoaPorCarroWhereUniqueInput | PessoaPorCarroWhereUniqueInput[]
    connect?: PessoaPorCarroWhereUniqueInput | PessoaPorCarroWhereUniqueInput[]
    update?: PessoaPorCarroUpdateWithWhereUniqueWithoutPessoaInput | PessoaPorCarroUpdateWithWhereUniqueWithoutPessoaInput[]
    updateMany?: PessoaPorCarroUpdateManyWithWhereWithoutPessoaInput | PessoaPorCarroUpdateManyWithWhereWithoutPessoaInput[]
    deleteMany?: PessoaPorCarroScalarWhereInput | PessoaPorCarroScalarWhereInput[]
  }

  export type TelefoneUncheckedUpdateManyWithoutPessoaNestedInput = {
    create?: XOR<TelefoneCreateWithoutPessoaInput, TelefoneUncheckedCreateWithoutPessoaInput> | TelefoneCreateWithoutPessoaInput[] | TelefoneUncheckedCreateWithoutPessoaInput[]
    connectOrCreate?: TelefoneCreateOrConnectWithoutPessoaInput | TelefoneCreateOrConnectWithoutPessoaInput[]
    upsert?: TelefoneUpsertWithWhereUniqueWithoutPessoaInput | TelefoneUpsertWithWhereUniqueWithoutPessoaInput[]
    createMany?: TelefoneCreateManyPessoaInputEnvelope
    set?: TelefoneWhereUniqueInput | TelefoneWhereUniqueInput[]
    disconnect?: TelefoneWhereUniqueInput | TelefoneWhereUniqueInput[]
    delete?: TelefoneWhereUniqueInput | TelefoneWhereUniqueInput[]
    connect?: TelefoneWhereUniqueInput | TelefoneWhereUniqueInput[]
    update?: TelefoneUpdateWithWhereUniqueWithoutPessoaInput | TelefoneUpdateWithWhereUniqueWithoutPessoaInput[]
    updateMany?: TelefoneUpdateManyWithWhereWithoutPessoaInput | TelefoneUpdateManyWithWhereWithoutPessoaInput[]
    deleteMany?: TelefoneScalarWhereInput | TelefoneScalarWhereInput[]
  }

  export type PessoaPorCarroCreateNestedManyWithoutCarroInput = {
    create?: XOR<PessoaPorCarroCreateWithoutCarroInput, PessoaPorCarroUncheckedCreateWithoutCarroInput> | PessoaPorCarroCreateWithoutCarroInput[] | PessoaPorCarroUncheckedCreateWithoutCarroInput[]
    connectOrCreate?: PessoaPorCarroCreateOrConnectWithoutCarroInput | PessoaPorCarroCreateOrConnectWithoutCarroInput[]
    createMany?: PessoaPorCarroCreateManyCarroInputEnvelope
    connect?: PessoaPorCarroWhereUniqueInput | PessoaPorCarroWhereUniqueInput[]
  }

  export type PessoaPorCarroUncheckedCreateNestedManyWithoutCarroInput = {
    create?: XOR<PessoaPorCarroCreateWithoutCarroInput, PessoaPorCarroUncheckedCreateWithoutCarroInput> | PessoaPorCarroCreateWithoutCarroInput[] | PessoaPorCarroUncheckedCreateWithoutCarroInput[]
    connectOrCreate?: PessoaPorCarroCreateOrConnectWithoutCarroInput | PessoaPorCarroCreateOrConnectWithoutCarroInput[]
    createMany?: PessoaPorCarroCreateManyCarroInputEnvelope
    connect?: PessoaPorCarroWhereUniqueInput | PessoaPorCarroWhereUniqueInput[]
  }

  export type PessoaPorCarroUpdateManyWithoutCarroNestedInput = {
    create?: XOR<PessoaPorCarroCreateWithoutCarroInput, PessoaPorCarroUncheckedCreateWithoutCarroInput> | PessoaPorCarroCreateWithoutCarroInput[] | PessoaPorCarroUncheckedCreateWithoutCarroInput[]
    connectOrCreate?: PessoaPorCarroCreateOrConnectWithoutCarroInput | PessoaPorCarroCreateOrConnectWithoutCarroInput[]
    upsert?: PessoaPorCarroUpsertWithWhereUniqueWithoutCarroInput | PessoaPorCarroUpsertWithWhereUniqueWithoutCarroInput[]
    createMany?: PessoaPorCarroCreateManyCarroInputEnvelope
    set?: PessoaPorCarroWhereUniqueInput | PessoaPorCarroWhereUniqueInput[]
    disconnect?: PessoaPorCarroWhereUniqueInput | PessoaPorCarroWhereUniqueInput[]
    delete?: PessoaPorCarroWhereUniqueInput | PessoaPorCarroWhereUniqueInput[]
    connect?: PessoaPorCarroWhereUniqueInput | PessoaPorCarroWhereUniqueInput[]
    update?: PessoaPorCarroUpdateWithWhereUniqueWithoutCarroInput | PessoaPorCarroUpdateWithWhereUniqueWithoutCarroInput[]
    updateMany?: PessoaPorCarroUpdateManyWithWhereWithoutCarroInput | PessoaPorCarroUpdateManyWithWhereWithoutCarroInput[]
    deleteMany?: PessoaPorCarroScalarWhereInput | PessoaPorCarroScalarWhereInput[]
  }

  export type PessoaPorCarroUncheckedUpdateManyWithoutCarroNestedInput = {
    create?: XOR<PessoaPorCarroCreateWithoutCarroInput, PessoaPorCarroUncheckedCreateWithoutCarroInput> | PessoaPorCarroCreateWithoutCarroInput[] | PessoaPorCarroUncheckedCreateWithoutCarroInput[]
    connectOrCreate?: PessoaPorCarroCreateOrConnectWithoutCarroInput | PessoaPorCarroCreateOrConnectWithoutCarroInput[]
    upsert?: PessoaPorCarroUpsertWithWhereUniqueWithoutCarroInput | PessoaPorCarroUpsertWithWhereUniqueWithoutCarroInput[]
    createMany?: PessoaPorCarroCreateManyCarroInputEnvelope
    set?: PessoaPorCarroWhereUniqueInput | PessoaPorCarroWhereUniqueInput[]
    disconnect?: PessoaPorCarroWhereUniqueInput | PessoaPorCarroWhereUniqueInput[]
    delete?: PessoaPorCarroWhereUniqueInput | PessoaPorCarroWhereUniqueInput[]
    connect?: PessoaPorCarroWhereUniqueInput | PessoaPorCarroWhereUniqueInput[]
    update?: PessoaPorCarroUpdateWithWhereUniqueWithoutCarroInput | PessoaPorCarroUpdateWithWhereUniqueWithoutCarroInput[]
    updateMany?: PessoaPorCarroUpdateManyWithWhereWithoutCarroInput | PessoaPorCarroUpdateManyWithWhereWithoutCarroInput[]
    deleteMany?: PessoaPorCarroScalarWhereInput | PessoaPorCarroScalarWhereInput[]
  }

  export type PessoaCreateNestedOneWithoutCarrosInput = {
    create?: XOR<PessoaCreateWithoutCarrosInput, PessoaUncheckedCreateWithoutCarrosInput>
    connectOrCreate?: PessoaCreateOrConnectWithoutCarrosInput
    connect?: PessoaWhereUniqueInput
  }

  export type CarroCreateNestedOneWithoutPessoasInput = {
    create?: XOR<CarroCreateWithoutPessoasInput, CarroUncheckedCreateWithoutPessoasInput>
    connectOrCreate?: CarroCreateOrConnectWithoutPessoasInput
    connect?: CarroWhereUniqueInput
  }

  export type PessoaUpdateOneRequiredWithoutCarrosNestedInput = {
    create?: XOR<PessoaCreateWithoutCarrosInput, PessoaUncheckedCreateWithoutCarrosInput>
    connectOrCreate?: PessoaCreateOrConnectWithoutCarrosInput
    upsert?: PessoaUpsertWithoutCarrosInput
    connect?: PessoaWhereUniqueInput
    update?: XOR<XOR<PessoaUpdateToOneWithWhereWithoutCarrosInput, PessoaUpdateWithoutCarrosInput>, PessoaUncheckedUpdateWithoutCarrosInput>
  }

  export type CarroUpdateOneRequiredWithoutPessoasNestedInput = {
    create?: XOR<CarroCreateWithoutPessoasInput, CarroUncheckedCreateWithoutPessoasInput>
    connectOrCreate?: CarroCreateOrConnectWithoutPessoasInput
    upsert?: CarroUpsertWithoutPessoasInput
    connect?: CarroWhereUniqueInput
    update?: XOR<XOR<CarroUpdateToOneWithWhereWithoutPessoasInput, CarroUpdateWithoutPessoasInput>, CarroUncheckedUpdateWithoutPessoasInput>
  }

  export type PessoaCreateNestedOneWithoutTelefonesInput = {
    create?: XOR<PessoaCreateWithoutTelefonesInput, PessoaUncheckedCreateWithoutTelefonesInput>
    connectOrCreate?: PessoaCreateOrConnectWithoutTelefonesInput
    connect?: PessoaWhereUniqueInput
  }

  export type PessoaUpdateOneRequiredWithoutTelefonesNestedInput = {
    create?: XOR<PessoaCreateWithoutTelefonesInput, PessoaUncheckedCreateWithoutTelefonesInput>
    connectOrCreate?: PessoaCreateOrConnectWithoutTelefonesInput
    upsert?: PessoaUpsertWithoutTelefonesInput
    connect?: PessoaWhereUniqueInput
    update?: XOR<XOR<PessoaUpdateToOneWithWhereWithoutTelefonesInput, PessoaUpdateWithoutTelefonesInput>, PessoaUncheckedUpdateWithoutTelefonesInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type PessoaPorCarroCreateWithoutPessoaInput = {
    carro: CarroCreateNestedOneWithoutPessoasInput
  }

  export type PessoaPorCarroUncheckedCreateWithoutPessoaInput = {
    idcarro: number
  }

  export type PessoaPorCarroCreateOrConnectWithoutPessoaInput = {
    where: PessoaPorCarroWhereUniqueInput
    create: XOR<PessoaPorCarroCreateWithoutPessoaInput, PessoaPorCarroUncheckedCreateWithoutPessoaInput>
  }

  export type PessoaPorCarroCreateManyPessoaInputEnvelope = {
    data: PessoaPorCarroCreateManyPessoaInput | PessoaPorCarroCreateManyPessoaInput[]
    skipDuplicates?: boolean
  }

  export type TelefoneCreateWithoutPessoaInput = {
    numero: string
  }

  export type TelefoneUncheckedCreateWithoutPessoaInput = {
    idtelefone?: number
    numero: string
  }

  export type TelefoneCreateOrConnectWithoutPessoaInput = {
    where: TelefoneWhereUniqueInput
    create: XOR<TelefoneCreateWithoutPessoaInput, TelefoneUncheckedCreateWithoutPessoaInput>
  }

  export type TelefoneCreateManyPessoaInputEnvelope = {
    data: TelefoneCreateManyPessoaInput | TelefoneCreateManyPessoaInput[]
    skipDuplicates?: boolean
  }

  export type PessoaPorCarroUpsertWithWhereUniqueWithoutPessoaInput = {
    where: PessoaPorCarroWhereUniqueInput
    update: XOR<PessoaPorCarroUpdateWithoutPessoaInput, PessoaPorCarroUncheckedUpdateWithoutPessoaInput>
    create: XOR<PessoaPorCarroCreateWithoutPessoaInput, PessoaPorCarroUncheckedCreateWithoutPessoaInput>
  }

  export type PessoaPorCarroUpdateWithWhereUniqueWithoutPessoaInput = {
    where: PessoaPorCarroWhereUniqueInput
    data: XOR<PessoaPorCarroUpdateWithoutPessoaInput, PessoaPorCarroUncheckedUpdateWithoutPessoaInput>
  }

  export type PessoaPorCarroUpdateManyWithWhereWithoutPessoaInput = {
    where: PessoaPorCarroScalarWhereInput
    data: XOR<PessoaPorCarroUpdateManyMutationInput, PessoaPorCarroUncheckedUpdateManyWithoutPessoaInput>
  }

  export type PessoaPorCarroScalarWhereInput = {
    AND?: PessoaPorCarroScalarWhereInput | PessoaPorCarroScalarWhereInput[]
    OR?: PessoaPorCarroScalarWhereInput[]
    NOT?: PessoaPorCarroScalarWhereInput | PessoaPorCarroScalarWhereInput[]
    idpessoa?: IntFilter<"PessoaPorCarro"> | number
    idcarro?: IntFilter<"PessoaPorCarro"> | number
  }

  export type TelefoneUpsertWithWhereUniqueWithoutPessoaInput = {
    where: TelefoneWhereUniqueInput
    update: XOR<TelefoneUpdateWithoutPessoaInput, TelefoneUncheckedUpdateWithoutPessoaInput>
    create: XOR<TelefoneCreateWithoutPessoaInput, TelefoneUncheckedCreateWithoutPessoaInput>
  }

  export type TelefoneUpdateWithWhereUniqueWithoutPessoaInput = {
    where: TelefoneWhereUniqueInput
    data: XOR<TelefoneUpdateWithoutPessoaInput, TelefoneUncheckedUpdateWithoutPessoaInput>
  }

  export type TelefoneUpdateManyWithWhereWithoutPessoaInput = {
    where: TelefoneScalarWhereInput
    data: XOR<TelefoneUpdateManyMutationInput, TelefoneUncheckedUpdateManyWithoutPessoaInput>
  }

  export type TelefoneScalarWhereInput = {
    AND?: TelefoneScalarWhereInput | TelefoneScalarWhereInput[]
    OR?: TelefoneScalarWhereInput[]
    NOT?: TelefoneScalarWhereInput | TelefoneScalarWhereInput[]
    idtelefone?: IntFilter<"Telefone"> | number
    idpessoa?: IntFilter<"Telefone"> | number
    numero?: StringFilter<"Telefone"> | string
  }

  export type PessoaPorCarroCreateWithoutCarroInput = {
    pessoa: PessoaCreateNestedOneWithoutCarrosInput
  }

  export type PessoaPorCarroUncheckedCreateWithoutCarroInput = {
    idpessoa: number
  }

  export type PessoaPorCarroCreateOrConnectWithoutCarroInput = {
    where: PessoaPorCarroWhereUniqueInput
    create: XOR<PessoaPorCarroCreateWithoutCarroInput, PessoaPorCarroUncheckedCreateWithoutCarroInput>
  }

  export type PessoaPorCarroCreateManyCarroInputEnvelope = {
    data: PessoaPorCarroCreateManyCarroInput | PessoaPorCarroCreateManyCarroInput[]
    skipDuplicates?: boolean
  }

  export type PessoaPorCarroUpsertWithWhereUniqueWithoutCarroInput = {
    where: PessoaPorCarroWhereUniqueInput
    update: XOR<PessoaPorCarroUpdateWithoutCarroInput, PessoaPorCarroUncheckedUpdateWithoutCarroInput>
    create: XOR<PessoaPorCarroCreateWithoutCarroInput, PessoaPorCarroUncheckedCreateWithoutCarroInput>
  }

  export type PessoaPorCarroUpdateWithWhereUniqueWithoutCarroInput = {
    where: PessoaPorCarroWhereUniqueInput
    data: XOR<PessoaPorCarroUpdateWithoutCarroInput, PessoaPorCarroUncheckedUpdateWithoutCarroInput>
  }

  export type PessoaPorCarroUpdateManyWithWhereWithoutCarroInput = {
    where: PessoaPorCarroScalarWhereInput
    data: XOR<PessoaPorCarroUpdateManyMutationInput, PessoaPorCarroUncheckedUpdateManyWithoutCarroInput>
  }

  export type PessoaCreateWithoutCarrosInput = {
    nome: string
    email: string
    telefones?: TelefoneCreateNestedManyWithoutPessoaInput
  }

  export type PessoaUncheckedCreateWithoutCarrosInput = {
    idpessoa?: number
    nome: string
    email: string
    telefones?: TelefoneUncheckedCreateNestedManyWithoutPessoaInput
  }

  export type PessoaCreateOrConnectWithoutCarrosInput = {
    where: PessoaWhereUniqueInput
    create: XOR<PessoaCreateWithoutCarrosInput, PessoaUncheckedCreateWithoutCarrosInput>
  }

  export type CarroCreateWithoutPessoasInput = {
    modelo: string
    marca: string
    ano: number
  }

  export type CarroUncheckedCreateWithoutPessoasInput = {
    idcarro?: number
    modelo: string
    marca: string
    ano: number
  }

  export type CarroCreateOrConnectWithoutPessoasInput = {
    where: CarroWhereUniqueInput
    create: XOR<CarroCreateWithoutPessoasInput, CarroUncheckedCreateWithoutPessoasInput>
  }

  export type PessoaUpsertWithoutCarrosInput = {
    update: XOR<PessoaUpdateWithoutCarrosInput, PessoaUncheckedUpdateWithoutCarrosInput>
    create: XOR<PessoaCreateWithoutCarrosInput, PessoaUncheckedCreateWithoutCarrosInput>
    where?: PessoaWhereInput
  }

  export type PessoaUpdateToOneWithWhereWithoutCarrosInput = {
    where?: PessoaWhereInput
    data: XOR<PessoaUpdateWithoutCarrosInput, PessoaUncheckedUpdateWithoutCarrosInput>
  }

  export type PessoaUpdateWithoutCarrosInput = {
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telefones?: TelefoneUpdateManyWithoutPessoaNestedInput
  }

  export type PessoaUncheckedUpdateWithoutCarrosInput = {
    idpessoa?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telefones?: TelefoneUncheckedUpdateManyWithoutPessoaNestedInput
  }

  export type CarroUpsertWithoutPessoasInput = {
    update: XOR<CarroUpdateWithoutPessoasInput, CarroUncheckedUpdateWithoutPessoasInput>
    create: XOR<CarroCreateWithoutPessoasInput, CarroUncheckedCreateWithoutPessoasInput>
    where?: CarroWhereInput
  }

  export type CarroUpdateToOneWithWhereWithoutPessoasInput = {
    where?: CarroWhereInput
    data: XOR<CarroUpdateWithoutPessoasInput, CarroUncheckedUpdateWithoutPessoasInput>
  }

  export type CarroUpdateWithoutPessoasInput = {
    modelo?: StringFieldUpdateOperationsInput | string
    marca?: StringFieldUpdateOperationsInput | string
    ano?: IntFieldUpdateOperationsInput | number
  }

  export type CarroUncheckedUpdateWithoutPessoasInput = {
    idcarro?: IntFieldUpdateOperationsInput | number
    modelo?: StringFieldUpdateOperationsInput | string
    marca?: StringFieldUpdateOperationsInput | string
    ano?: IntFieldUpdateOperationsInput | number
  }

  export type PessoaCreateWithoutTelefonesInput = {
    nome: string
    email: string
    carros?: PessoaPorCarroCreateNestedManyWithoutPessoaInput
  }

  export type PessoaUncheckedCreateWithoutTelefonesInput = {
    idpessoa?: number
    nome: string
    email: string
    carros?: PessoaPorCarroUncheckedCreateNestedManyWithoutPessoaInput
  }

  export type PessoaCreateOrConnectWithoutTelefonesInput = {
    where: PessoaWhereUniqueInput
    create: XOR<PessoaCreateWithoutTelefonesInput, PessoaUncheckedCreateWithoutTelefonesInput>
  }

  export type PessoaUpsertWithoutTelefonesInput = {
    update: XOR<PessoaUpdateWithoutTelefonesInput, PessoaUncheckedUpdateWithoutTelefonesInput>
    create: XOR<PessoaCreateWithoutTelefonesInput, PessoaUncheckedCreateWithoutTelefonesInput>
    where?: PessoaWhereInput
  }

  export type PessoaUpdateToOneWithWhereWithoutTelefonesInput = {
    where?: PessoaWhereInput
    data: XOR<PessoaUpdateWithoutTelefonesInput, PessoaUncheckedUpdateWithoutTelefonesInput>
  }

  export type PessoaUpdateWithoutTelefonesInput = {
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    carros?: PessoaPorCarroUpdateManyWithoutPessoaNestedInput
  }

  export type PessoaUncheckedUpdateWithoutTelefonesInput = {
    idpessoa?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    carros?: PessoaPorCarroUncheckedUpdateManyWithoutPessoaNestedInput
  }

  export type PessoaPorCarroCreateManyPessoaInput = {
    idcarro: number
  }

  export type TelefoneCreateManyPessoaInput = {
    idtelefone?: number
    numero: string
  }

  export type PessoaPorCarroUpdateWithoutPessoaInput = {
    carro?: CarroUpdateOneRequiredWithoutPessoasNestedInput
  }

  export type PessoaPorCarroUncheckedUpdateWithoutPessoaInput = {
    idcarro?: IntFieldUpdateOperationsInput | number
  }

  export type PessoaPorCarroUncheckedUpdateManyWithoutPessoaInput = {
    idcarro?: IntFieldUpdateOperationsInput | number
  }

  export type TelefoneUpdateWithoutPessoaInput = {
    numero?: StringFieldUpdateOperationsInput | string
  }

  export type TelefoneUncheckedUpdateWithoutPessoaInput = {
    idtelefone?: IntFieldUpdateOperationsInput | number
    numero?: StringFieldUpdateOperationsInput | string
  }

  export type TelefoneUncheckedUpdateManyWithoutPessoaInput = {
    idtelefone?: IntFieldUpdateOperationsInput | number
    numero?: StringFieldUpdateOperationsInput | string
  }

  export type PessoaPorCarroCreateManyCarroInput = {
    idpessoa: number
  }

  export type PessoaPorCarroUpdateWithoutCarroInput = {
    pessoa?: PessoaUpdateOneRequiredWithoutCarrosNestedInput
  }

  export type PessoaPorCarroUncheckedUpdateWithoutCarroInput = {
    idpessoa?: IntFieldUpdateOperationsInput | number
  }

  export type PessoaPorCarroUncheckedUpdateManyWithoutCarroInput = {
    idpessoa?: IntFieldUpdateOperationsInput | number
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}