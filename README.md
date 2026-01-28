# README

This README would normally document whatever steps are necessary to get the
application up and running.

This particular repo is, however, for testing a particular use case only - so not much here!

**Install ActionText**
albums % rails action_text:install
      append  app/javascript/application.js
   unchanged  config/importmap.rb
      append  app/javascript/application.js
   unchanged  config/importmap.rb
      create  app/assets/stylesheets/actiontext.css
      create  app/views/active_storage/blobs/_blob.html.erb
      create  app/views/layouts/action_text/contents/_content.html.erb
       rails  railties:install:migrations FROM=active_storage,action_text
Copied migration 20260128123816_create_active_storage_tables.active_storage.rb from active_storage
Copied migration 20260128123817_create_action_text_tables.action_text.rb from action_text
      invoke  test_unit
      create    test/fixtures/action_text/rich_texts.yml
      
**Adding Photo Resource**
√ albums % rails g scaffold Photo album:references by_line:string copyright_reference:string date_description:string external_id:integer photographer_id:integer position:integer published_at:datetime published_by_id:integer source_filename:string title:string 
      invoke  active_record
      create    db/migrate/20260128123108_create_photos.rb
      create    app/models/photo.rb
      invoke    test_unit
      create      test/models/photo_test.rb
      create      test/fixtures/photos.yml
      invoke  resource_route
       route    resources :photos
      invoke  scaffold_controller
      create    app/controllers/photos_controller.rb
      invoke    tailwindcss
      create      app/views/photos
      create      app/views/photos/index.html.erb
      create      app/views/photos/edit.html.erb
      create      app/views/photos/show.html.erb
      create      app/views/photos/new.html.erb
      create      app/views/photos/_form.html.erb
      create      app/views/photos/_photo.html.erb
      invoke    resource_route
      invoke    test_unit
      create      test/controllers/photos_controller_test.rb
      invoke    helper
      create      app/helpers/photos_helper.rb
      invoke      test_unit
      invoke    jbuilder
      create      app/views/photos/index.json.jbuilder
      create      app/views/photos/show.json.jbuilder
      create      app/views/photos/_photo.json.jbuilder

**Adding Album Resource**
√ lexxybug % rails g scaffold album ancestry ancestry_depth:integer cover_photo_id:integer external_id:integer header_format header_html:text hidden_to_public:boolean position:integer slug tenant_id:integer title view_type
      invoke  active_record
      create    db/migrate/20260128114807_create_albums.rb
      create    app/models/album.rb
      invoke    test_unit
      create      test/models/album_test.rb
      create      test/fixtures/albums.yml
      invoke  resource_route
       route    resources :albums
      invoke  scaffold_controller
      create    app/controllers/albums_controller.rb
      invoke    tailwindcss
      create      app/views/albums
      create      app/views/albums/index.html.erb
      create      app/views/albums/edit.html.erb
      create      app/views/albums/show.html.erb
      create      app/views/albums/new.html.erb
      create      app/views/albums/_form.html.erb
      create      app/views/albums/_album.html.erb
      invoke    resource_route
      invoke    test_unit
      create      test/controllers/albums_controller_test.rb
      create      test/system/albums_test.rb
        gsub      test/system/albums_test.rb
      invoke    helper
      create      app/helpers/albums_helper.rb
      invoke      test_unit
      invoke    jbuilder
      create      app/views/albums/index.json.jbuilder
      create      app/views/albums/show.json.jbuilder
      create      app/views/albums/_album.json.jbuilder

** Basic Installation **
√ src % rails new lexxybug -c tailwindcss
Expected '--css' to be one of tailwind, bootstrap, bulma, postcss, sass; got tailwindcss
?1 src % rails new lexxybug -c tailwind   
      create  
      create  README.md
      create  Rakefile
      create  .ruby-version
      create  config.ru
      create  .gitignore
      create  .gitattributes
      create  Gemfile
         run  git init from "."
Initialized empty Git repository in /Users/walther/Deling/Walther/src/lexxybug/.git/
      create  app
      create  app/assets/stylesheets/application.css
      create  app/controllers/application_controller.rb
      create  app/helpers/application_helper.rb
      create  app/jobs/application_job.rb
      create  app/mailers/application_mailer.rb
      create  app/models/application_record.rb
      create  app/views/layouts/application.html.erb
      create  app/views/layouts/mailer.html.erb
      create  app/views/layouts/mailer.text.erb
      create  app/views/pwa/manifest.json.erb
      create  app/views/pwa/service-worker.js
      create  app/assets/images
      create  app/assets/images/.keep
      create  app/controllers/concerns/.keep
      create  app/models/concerns/.keep
      create  bin
      create  bin/brakeman
      create  bin/dev
      create  bin/rails
      create  bin/rake
      create  bin/rubocop
      create  bin/setup
      create  bin/thrust
      create  Dockerfile
      create  .dockerignore
      create  bin/docker-entrypoint
      create  .rubocop.yml
      create  .github/workflows
      create  .github/workflows/ci.yml
      create  .github/dependabot.yml
      create  config
      create  config/routes.rb
      create  config/application.rb
      create  config/environment.rb
      create  config/cable.yml
      create  config/puma.rb
      create  config/storage.yml
      create  config/environments
      create  config/environments/development.rb
      create  config/environments/production.rb
      create  config/environments/test.rb
      create  config/initializers
      create  config/initializers/assets.rb
      create  config/initializers/content_security_policy.rb
      create  config/initializers/cors.rb
      create  config/initializers/filter_parameter_logging.rb
      create  config/initializers/inflections.rb
      create  config/initializers/new_framework_defaults_8_0.rb
      create  config/locales
      create  config/locales/en.yml
      create  config/master.key
      append  .gitignore
      create  config/boot.rb
      create  config/database.yml
      create  db
      create  db/seeds.rb
      create  lib
      create  lib/tasks
      create  lib/tasks/.keep
      create  log
      create  log/.keep
      create  public
      create  public/400.html
      create  public/404.html
      create  public/406-unsupported-browser.html
      create  public/422.html
      create  public/500.html
      create  public/icon.png
      create  public/icon.svg
      create  public/robots.txt
      create  script
      create  script/.keep
      create  tmp
      create  tmp/.keep
      create  tmp/pids
      create  tmp/pids/.keep
      create  vendor
      create  vendor/.keep
      create  test/fixtures/files
      create  test/fixtures/files/.keep
      create  test/controllers
      create  test/controllers/.keep
      create  test/mailers
      create  test/mailers/.keep
      create  test/models
      create  test/models/.keep
      create  test/helpers
      create  test/helpers/.keep
      create  test/integration
      create  test/integration/.keep
      create  test/test_helper.rb
      create  test/system
      create  test/system/.keep
      create  test/application_system_test_case.rb
      create  storage
      create  storage/.keep
      create  tmp/storage
      create  tmp/storage/.keep
      remove  config/initializers/cors.rb
      remove  config/initializers/new_framework_defaults_8_0.rb
         run  bundle install --quiet
         run  bundle lock --add-platform=x86_64-linux
Writing lockfile to /Users/walther/Deling/Walther/src/lexxybug/Gemfile.lock
         run  bundle lock --add-platform=aarch64-linux
Writing lockfile to /Users/walther/Deling/Walther/src/lexxybug/Gemfile.lock
         run  bundle binstubs bundler
Bundler itself does not use binstubs because its version is selected by RubyGems
       rails  importmap:install
       apply  /Users/walther/.bundle/ruby/3.4.0/gems/importmap-rails-2.2.3/lib/install/install.rb
  Add Importmap include tags in application layout
      insert    app/views/layouts/application.html.erb
  Create application.js module as entrypoint
      create    app/javascript/application.js
  Use vendor/javascript for downloaded pins
      create    vendor/javascript
      create    vendor/javascript/.keep
  Configure importmap paths in config/importmap.rb
      create    config/importmap.rb
  Copying binstub
      create    bin/importmap
         run  bundle install --quiet
       rails  turbo:install stimulus:install
       apply  /Users/walther/.bundle/ruby/3.4.0/gems/turbo-rails-2.0.21/lib/install/turbo_with_importmap.rb
  Import Turbo
      append    app/javascript/application.js
  Pin Turbo
      append    config/importmap.rb
         run  bundle install --quiet
       apply  /Users/walther/.bundle/ruby/3.4.0/gems/stimulus-rails-1.3.4/lib/install/stimulus_with_importmap.rb
  Create controllers directory
      create    app/javascript/controllers
      create    app/javascript/controllers/index.js
      create    app/javascript/controllers/application.js
      create    app/javascript/controllers/hello_controller.js
  Import Stimulus controllers
      append    app/javascript/application.js
  Pin Stimulus
  Appending: pin "@hotwired/stimulus", to: "stimulus.min.js"
      append    config/importmap.rb
  Appending: pin "@hotwired/stimulus-loading", to: "stimulus-loading.js"
      append    config/importmap.rb
  Pin all controllers
  Appending: pin_all_from "app/javascript/controllers", under: "controllers"
      append    config/importmap.rb
         run  bundle install --quiet
       rails  tailwindcss:install
       apply  /Users/walther/.bundle/ruby/3.4.0/gems/tailwindcss-rails-4.4.0/lib/install/install_tailwindcss.rb
  Add Tailwindcss container element in application layout
      insert    app/views/layouts/application.html.erb
      insert    app/views/layouts/application.html.erb
  Build into app/assets/builds
      create    app/assets/builds
      create    app/assets/builds/.keep
      append    .gitignore
  Add default /Users/walther/Deling/Walther/src/lexxybug/app/assets/tailwind/application.css
      create    app/assets/tailwind/application.css
  Add default Procfile.dev
      create    Procfile.dev
  Ensure foreman is installed
         run    gem install foreman from "."
Successfully installed foreman-0.90.0
Parsing documentation for foreman-0.90.0
Done installing documentation for foreman after 0 seconds
Parsing documentation for foreman-0.90.0
Done installing documentation for foreman after 0 seconds
1 gem installed

A new release of RubyGems is available: 4.0.2 → 4.0.4!
Run `gem update --system 4.0.4` to update your installation.

  Add bin/dev to start foreman
       force    bin/dev
  Compile initial Tailwind build
         run    rails tailwindcss:build from "."
≈ tailwindcss v4.1.18

Done in 48ms
         run  bundle install --quiet
         run  bundle binstubs kamal
         run  bundle exec kamal init
Created configuration file in config/deploy.yml
Created .kamal/secrets file
Created sample hooks in .kamal/hooks
       force  .kamal/secrets
       force  config/deploy.yml
       rails  solid_cache:install solid_queue:install solid_cable:install
      create  config/cache.yml
      create  db/cache_schema.rb
        gsub  config/environments/production.rb
      create  config/queue.yml
      create  config/recurring.yml
      create  db/queue_schema.rb
      create  bin/jobs
        gsub  config/environments/production.rb
      create  db/cable_schema.rb
       force  config/cable.yml