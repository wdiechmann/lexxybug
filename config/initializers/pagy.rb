# Pagy initializer
require "pagy/extras/overflow"

# Default items per page (can be overridden per pagy call)
Pagy::DEFAULT[:items] = 20

# Overflow handling - keep last page if beyond
Pagy::DEFAULT[:overflow] = :last_page
