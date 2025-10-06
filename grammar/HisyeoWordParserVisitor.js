// Generated from C:\Users\madca\IdeaProjects\antlr-hisyeo\grammar\HisyeoWordParser.g4 by ANTLR 4.7.2
// jshint ignore: start
var antlr4 = require('antlr4/index');

// This class defines a complete generic visitor for a parse tree produced by HisyeoWordParser.

function HisyeoWordParserVisitor() {
	antlr4.tree.ParseTreeVisitor.call(this);
	return this;
}

HisyeoWordParserVisitor.prototype = Object.create(antlr4.tree.ParseTreeVisitor.prototype);
HisyeoWordParserVisitor.prototype.constructor = HisyeoWordParserVisitor;

// Visit a parse tree produced by HisyeoWordParser#postposition.
HisyeoWordParserVisitor.prototype.visitPostposition = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoWordParser#pronoun.
HisyeoWordParserVisitor.prototype.visitPronoun = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoWordParser#rawVerbs.
HisyeoWordParserVisitor.prototype.visitRawVerbs = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoWordParser#rawNouns.
HisyeoWordParserVisitor.prototype.visitRawNouns = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoWordParser#rawModifiers.
HisyeoWordParserVisitor.prototype.visitRawModifiers = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoWordParser#connector.
HisyeoWordParserVisitor.prototype.visitConnector = function(ctx) {
  return this.visitChildren(ctx);
};



exports.HisyeoWordParserVisitor = HisyeoWordParserVisitor;