// Generated from C:\Users\madca\IdeaProjects\antlr-hisyeo\grammar\HisyeoParser.g4 by ANTLR 4.7.2
// jshint ignore: start
var antlr4 = require('antlr4/index');

// This class defines a complete generic visitor for a parse tree produced by HisyeoParser.

function HisyeoParserVisitor() {
	antlr4.tree.ParseTreeVisitor.call(this);
	return this;
}

HisyeoParserVisitor.prototype = Object.create(antlr4.tree.ParseTreeVisitor.prototype);
HisyeoParserVisitor.prototype.constructor = HisyeoParserVisitor;

// Visit a parse tree produced by HisyeoParser#sentences.
HisyeoParserVisitor.prototype.visitSentences = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#sentence.
HisyeoParserVisitor.prototype.visitSentence = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#restrictedSentence.
HisyeoParserVisitor.prototype.visitRestrictedSentence = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#freeAgentConstituent.
HisyeoParserVisitor.prototype.visitFreeAgentConstituent = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#constituent.
HisyeoParserVisitor.prototype.visitConstituent = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#modifierClause.
HisyeoParserVisitor.prototype.visitModifierClause = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#subordinateClause.
HisyeoParserVisitor.prototype.visitSubordinateClause = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#transitiveVerb.
HisyeoParserVisitor.prototype.visitTransitiveVerb = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#quantity.
HisyeoParserVisitor.prototype.visitQuantity = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#preposition.
HisyeoParserVisitor.prototype.visitPreposition = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#prepParticle.
HisyeoParserVisitor.prototype.visitPrepParticle = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#nounPhrase.
HisyeoParserVisitor.prototype.visitNounPhrase = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#prepPhrase.
HisyeoParserVisitor.prototype.visitPrepPhrase = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#contentWord.
HisyeoParserVisitor.prototype.visitContentWord = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#nonVerbWord.
HisyeoParserVisitor.prototype.visitNonVerbWord = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#expandedWord.
HisyeoParserVisitor.prototype.visitExpandedWord = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#contentParticles.
HisyeoParserVisitor.prototype.visitContentParticles = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#baseVerb.
HisyeoParserVisitor.prototype.visitBaseVerb = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#verbMarker.
HisyeoParserVisitor.prototype.visitVerbMarker = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#verbModifier.
HisyeoParserVisitor.prototype.visitVerbModifier = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#baseNoun.
HisyeoParserVisitor.prototype.visitBaseNoun = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#baseModifier.
HisyeoParserVisitor.prototype.visitBaseModifier = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#relativeQuantity.
HisyeoParserVisitor.prototype.visitRelativeQuantity = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#nominalQuantity.
HisyeoParserVisitor.prototype.visitNominalQuantity = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#postposition.
HisyeoParserVisitor.prototype.visitPostposition = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#pronoun.
HisyeoParserVisitor.prototype.visitPronoun = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#rawVerbs.
HisyeoParserVisitor.prototype.visitRawVerbs = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#rawNouns.
HisyeoParserVisitor.prototype.visitRawNouns = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#rawModifiers.
HisyeoParserVisitor.prototype.visitRawModifiers = function(ctx) {
  return this.visitChildren(ctx);
};


// Visit a parse tree produced by HisyeoParser#connector.
HisyeoParserVisitor.prototype.visitConnector = function(ctx) {
  return this.visitChildren(ctx);
};



exports.HisyeoParserVisitor = HisyeoParserVisitor;