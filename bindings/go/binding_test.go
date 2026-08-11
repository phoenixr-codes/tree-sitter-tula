package tree_sitter_tula_test

import (
	"testing"

	tree_sitter "github.com/tree-sitter/go-tree-sitter"
	tree_sitter_tula "github.com/phoenixr-codes/tree-sitter-tula/bindings/go"
)

func TestCanLoadGrammar(t *testing.T) {
	language := tree_sitter.NewLanguage(tree_sitter_tula.Language())
	if language == nil {
		t.Errorf("Error loading Tula grammar")
	}
}
