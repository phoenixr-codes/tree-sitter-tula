/**
 * @file Tula (Turing Language) is an Esoteric Programming Language based on Turing Machine and extended with Set Theory.
 * @author Jonas da Silva
 * @license Unlicense
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

export default grammar({
  name: 'tula',

  extras: $ => [
    /\s/,
    $.comment,
  ],

  word: $ => $.identifier,

  rules: {
    source_file: $ => repeat($._statement),

    // -------------------------------------------------------------------------
    // Statements
    // -------------------------------------------------------------------------

    _statement: $ => choice(
      $.case_statement,
      $.trace_statement,
      $.let_statement,
      $.for_statement,
      $.block,
    ),

    case_statement: $ => seq(
      'case',
      field('state', $._expr),
      field('read', $._expr),
      field('write', $._expr),
      field('step', $.step),
      field('next', $._expr),
    ),

    trace_statement: $ => seq(
      'trace',
      field('state', $._expr),
      field('tape', $.tape),
    ),

    let_statement: $ => seq(
      'let',
      field('name', $.identifier),
      field('value', $.set_expression),
    ),

    for_statement: $ => seq(
      'for',
      $.quantifier,
      'in',
      field('set', $.set_expression),
      field('body', choice(
        $.case_statement,
        $.for_statement,
        $.block,
      )),
    ),

    block: $ => seq(
      '{',
      repeat($._statement),
      '}',
    ),

    // -------------------------------------------------------------------------
    // Universal quantification
    // -------------------------------------------------------------------------

    quantifier: $ => choice(
      //$.single_quantifier,
      $.multi_quantifier,
    ),

    single_quantifier: $ => $.identifier,

    multi_quantifier: $ => seq(
      repeat1($.identifier),
    ),

    // -------------------------------------------------------------------------
    // Tape
    // -------------------------------------------------------------------------

    tape: $ => seq(
      '{',
      repeat($._expr),
      '}',
    ),

    // -------------------------------------------------------------------------
    // Expressions
    // -------------------------------------------------------------------------

    _expr: $ => choice(
      $.eval_expression,
      $.compound_expression,
      $.symbol,
    ),

    compound_expression: $ => seq(
      '(',
      repeat($._expr),
      ')',
    ),

    eval_expression: $ => seq(
      '[',
      field('left', $._expr),
      field('operator', $._expr),
      field('right', $._expr),
      ']',
    ),

    // -------------------------------------------------------------------------
    // Symbols / literals
    // -------------------------------------------------------------------------

    symbol: $ => choice(
      $.integer,
      $.real,
      $.string,
      $.boolean,
      $.identifier,
    ),

    integer: $ => /-?(?:0|[1-9][0-9]*)/,

    real: $ => /-?(?:[0-9]+\.[0-9]+)/,

    string: $ => /'(?:\\.|[^'\\])*'/,

    boolean: $ => choice(
      'true',
      'false',
    ),

    identifier: $ => /[^\s{}()\[\]']+/,

    // -------------------------------------------------------------------------
    // Machine movement
    // -------------------------------------------------------------------------

    step: $ => choice(
      '<-',
      '->',
      '.',
    ),

    // -------------------------------------------------------------------------
    // Sets
    // -------------------------------------------------------------------------

    set_expression: $ => choice(
      $.set_literal,
      $.set_identifier,
      $.magical_set,
      $.set_binary_expression,
      $.parenthesized_set_expression,
    ),

    set_literal: $ => seq(
      '{',
      repeat($._expr),
      '}',
    ),

    set_identifier: $ => $.identifier,

    magical_set: $ => choice(
      'Integer',
      'Real',
      'String',
    ),

    parenthesized_set_expression: $ => seq(
      '(',
      $.set_expression,
      ')',
    ),

    set_binary_expression: $ => choice(
      prec.left(1, seq(
        $.set_expression,
        '+',
        $.set_expression,
      )),

      prec.left(1, seq(
        $.set_expression,
        '-',
        $.set_expression,
      )),

      prec.left(2, seq(
        $.set_expression,
        '*',
        $.set_expression,
      )),
    ),

    // -------------------------------------------------------------------------
    // Comments
    // -------------------------------------------------------------------------

    comment: $ => token(seq(
      '//',
      /.*/,
    )),
  },
});
