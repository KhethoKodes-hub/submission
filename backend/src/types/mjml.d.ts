declare module 'mjml' {
  type MjmlError = {
    line?: number;
    message: string;
    tagName?: string;
    formattedMessage?: string;
  };

  type MjmlOptions = {
    minify?: boolean;
    validationLevel?: 'soft' | 'strict' | 'skip';
  };

  type MjmlResult = {
    html: string;
    errors: MjmlError[];
  };

  export default function mjml2html(input: string, options?: MjmlOptions): MjmlResult;
}
