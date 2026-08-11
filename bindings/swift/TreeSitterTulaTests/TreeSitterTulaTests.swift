import XCTest
import SwiftTreeSitter
import TreeSitterTula

final class TreeSitterTulaTests: XCTestCase {
    func testCanLoadGrammar() throws {
        let parser = Parser()
        let language = Language(language: tree_sitter_tula())
        XCTAssertNoThrow(try parser.setLanguage(language),
                         "Error loading Tula grammar")
    }
}
