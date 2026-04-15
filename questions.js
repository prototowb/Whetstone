// Combined and deduplicated 
const questions = [
  {
    "title": "What is the default schedule for maintenance tasks in AEM at the maintenance screen (http://localhost:4502/libs/granite/operations/content/maintenance.html)?",
    "answers": [
      {
        "text": "Daily",
        "response": true
      },
      {
        "text": "Yearly",
        "response": false
      },
      {
        "text": "Monthly",
        "response": false
      },
      {
        "text": "Weekly",
        "response": false
      }
    ],
    "explanation": "Daily is the correct default schedule for AEM maintenance tasks. AEM is designed to perform critical maintenance operations (like repository consistency checks, workflow purging, audit log maintenance, etc.) on a daily basis. This ensures the system stays optimized, clean, and performant without requiring manual interventions. ❌ Monthly, Weekly, and Yearly are too infrequent for the required system optimizations and would risk allowing repository bloating or performance degradation. Adobe sets Daily as the default to minimize technical debt and maintain system health. When you visit the AEM Maintenance screen, you will typically find tasks like Version Purge, Audit Log Maintenance, Workflow Purge, all set with daily triggers unless manually reconfigured.",
    "resources": [
      "Adobe Official Documentation – Maintenance Tasks in AEM"
    ]
  },
  {
    "title": "A developer wants to create a custom component that inherits the functionality of a core component. What type of component should the developer create?",
    "answers": [
      {
        "text": "Core component",
        "response": false
      },
      {
        "text": "Proxy Component",
        "response": true
      },
      {
        "text": "Custom Component",
        "response": false
      }
    ],
    "explanation": "A Proxy Component is the correct type of component a developer should create when they want to inherit (reuse) the full functionality of a Core Component while still being able to customize styles, dialogs, and behavior if needed. A Proxy Component points to an existing Core Component as its sling:resourceSuperType. This avoids duplicating code and ensures future Core Component upgrades are easier to apply. ❌ Core Component refers to the original Adobe-provided base components, not something a developer manually creates. ❌ Custom Component typically means creating a component from scratch, without inheriting from the Core Components.",
    "resources": [
      "Adobe Official Documentation – Proxy Components Overview"
    ]
  },
  {
    "title": "A developer needs to remove the selectors from the URL path/page.woo.foo.html. Which two syntaxes can be used to achieve this? (Choose two.)",
    "answers": [
      {
        "text": "${ 'path/page.woo.foo.html' @removeSelected[‘foo,bar’]}",
        "response": false
      },
      {
        "text": "${ 'path/page.woo.foo.html' @removeSelected{“foo”,”bar”,”woo”}}",
        "response": false
      },
      {
        "text": "${ 'path/page.woo.foo.html' @selectors}",
        "response": true
      },
      {
        "text": "${ 'path/page.woo.foo.html' @selectors='}",
        "response": true
      }
    ],
    "explanation": "✅${ 'path/page.woo.foo.html' @selectors='' } This syntax explicitly clears all selectors by setting the @selectors attribute to an empty string (''). ✅ ${ 'path/page.woo.foo.html' @selectors } Using @selectors alone without a value is shorthand for removing all existing selectors from the path. ❌ ${ 'path/page.woo.foo.html' @removeSelected{\"foo\",\"bar\",\"woo\"} } This is invalid syntax — @removeSelected does not exist in HTL. ❌ ${ 'path/page.woo.foo.html' @removeSelected['foo,bar'] } This is also invalid — @removeSelected does not exist in HTL, and the syntax is incorrect.",
    "resources": [
      "Adobe Official Documentation – HTL"
    ]
  },
  {
    "title": "What will be the correct syntax for getting request attribute in sling model? (choose two)",
    "answers": [
      {
        "text": "@Inject(name= testParam)",
        "response": false
      },
      {
        "text": "@RequestAttribute(“testParam”)",
        "response": true
      },
      {
        "text": "@Inject @Source(request-attributes) @Named(“testParam”)",
        "response": true
      }
    ],
    "explanation": "✅ @RequestAttribute(\"testParam\") is a specific Sling Models annotation that directly injects a request attribute with the given name. ✅ @Inject @Source(\"request-attributes\") @Named(\"testParam\") is a combination that achieves the same goal: @Inject for standard injection, @Source(\"request-attributes\") specifies which source to inject from (request attributes), @Named(\"testParam\") specifies the exact name of the request attribute. ❌ @Inject(name= testParam) is incorrect syntax — @Inject by itself does not support a name parameter like that. Naming must be handled separately via @Named. Thus, both @RequestAttribute and @Inject + @Source + @Named are valid correct ways to inject request attributes.",
    "resources": [
      "Adobe Official Documentation – Sling Models and Request Attribute Injection",
      "Apache Sling Models API Documentation"
    ]
  },
  {
    "title": "Which two methods are used to update the Dispatcher cache? (Choose two.)",
    "answers": [
      {
        "text": "Auto-invalidation on dispatcher",
        "response": true
      },
      {
        "text": "Content update",
        "response": true
      },
      {
        "text": "Restart the publish instance",
        "response": false
      },
      {
        "text": "Restart author instance",
        "response": false
      }
    ],
    "explanation": "✅ Content update: When content is activated (published) from the Author to the Publish instance, the Dispatcher cache is either invalidated or refreshed based on the changes. Dispatcher listens for these replication events and flushes or invalidates the cached content automatically. ✅ Auto-invalidation on Dispatcher: Dispatcher can be configured to auto-invalidate cached content based on flush agents and cache control headers when content changes occur in the Publish instance. This avoids the need for manual cache clearing and keeps content fresh automatically. ❌ Restarting the author instance: This affects the content authoring environment, but does not update the Dispatcher cache at all. ❌ Restarting the publish instance: This affects the availability of content but does not clear or refresh the Dispatcher cache directly. Cached data would remain unless manually invalidated.",
    "resources": [
      "Adobe Official Documentation – Dispatcher Cache Invalidation"
    ]
  },
  {
    "title": "Which UI testing frameworks does Adobe currently recommend for AEM projects ?",
    "answers": [
      {
        "text": "JUnit",
        "response": false
      },
      {
        "text": "Cypress",
        "response": true
      },
      {
        "text": "Mocha.js",
        "response": false
      },
      {
        "text": "Selenium Automation",
        "response": false
      }
    ],
    "explanation": "✅ Cypress is Adobe’s currently recommended UI testing framework for AEM projects, especially for modern AEM as a Cloud Service and headless or SPA-based applications. It offers fast, reliable, and modern end-to-end (E2E) testing capabilities for UI components. Adobe provides example setups using Cypress in the AEM Test Samples repository. Adobe also supports examples using: WebdriverIO (JavaScript) (recommended for more customized or backend-driven UI tests), Java with WebDriver (traditional integration examples). ❌ Mocha.js is a general unit testing framework, not tailored for browser-based UI testing. ❌ Selenium Automation was heavily used historically, but Cypress is now the preferred faster alternative. ❌ JUnit is a Java unit testing framework — it’s great for backend services but not intended for UI automation testing.",
    "resources": [
      "Adobe Official Documentation – AEM Test Samples Repository (with Cypress examples)"
    ]
  },
  {
    "title": "For each CRX node in the hierarchy, which actions can be configured using the User Administration interface in AEM?",
    "answers": [
      {
        "text": "Read, Modify, Create, Delete, Read ACL, Edit ACL, Replicate",
        "response": true
      },
      {
        "text": "Read, Write, Delete, Edit ACL, Replicate",
        "response": false
      },
      {
        "text": "Read, Write, Read ACL, Edit ACL, Replicate",
        "response": false
      },
      {
        "text": "Read, Modify, Create, Delete, Read ACL, Edit ACL",
        "response": false
      }
    ],
    "explanation": "✅ The User Administration interface in AEM allows you to configure fine-grained permissions for users and groups at the CRX repository node level. The available permission actions that can be set are: Read — Ability to view a node or property. Modify — Ability to edit node or property content. Create — Ability to create new nodes or properties under a node. Delete — Ability to delete nodes or properties. Read ACL — Ability to read the access control lists (permissions). Edit ACL — Ability to modify the access control lists (permissions). Replicate — Ability to replicate (activate or deactivate) content between Author and Publish environments. ❌ Other options (B, C, D) are incomplete or missing important permissions like Create, Read ACL, or Replicate.",
    "resources": [
      "Adobe Official Documentation – Managing User Permissions"
    ]
  },
  {
    "title": "Which property of maven is used to build an AEM project with specific version ?",
    "answers": [
      {
        "text": "<version>",
        "response": false
      },
      {
        "text": "<aemVersion>",
        "response": true
      },
      {
        "text": "<sdkVersion>",
        "response": false
      },
      {
        "text": "<packageVersion>",
        "response": false
      }
    ],
    "explanation": "✅ In the AEM Project Archetype, the Maven property <aemVersion> defines which Adobe Experience Manager SDK version the project is targeting. It sets the dependencies, plugins, and compatibility configurations based on the AEM version you want to build against (e.g., 6.5.14, AEMaaCS). ❌ <sdkVersion> is not a recognized property in standard AEM Maven projects. ❌ <version> generally refers to the version of the Maven module itself, not the AEM version. ❌ <packageVersion> usually specifies the version of a content package, not the AEM platform.",
    "resources": [
      "Adobe Official Documentation – AEM Project Archetype Overview"
    ]
  },
  {
    "title": "Where in the codebase should a developer write code to overwrite OSGi configurations?",
    "answers": [
      {
        "text": "libs",
        "response": false
      },
      {
        "text": "core",
        "response": false
      },
      {
        "text": "ui.content",
        "response": false
      },
      {
        "text": "ui.apps",
        "response": true
      }
    ],
    "explanation": "✅ In AEM project structure, OSGi configuration overrides must be placed in the ui.apps module. Specifically, under a path like: /apps/<project-name>/config.<runmode>/com.example.MyService.cfg.json. ui.apps is where sling:OsgiConfig nodes and configurations are placed for deployment into the /apps part of the JCR repository. ❌ ui.content is used to store and deploy site content, templates, or experience fragments, not OSGi configurations. ❌ core is for Java classes and services (e.g., Sling Models, services) — not for deploying OSGi configurations. ❌ libs is Adobe’s internal area for default code and configurations — developers must not directly modify or deploy into /libs.",
    "resources": [
      "Adobe Official Documentation – Configuring OSGi in AEM"
    ]
  },
  {
    "title": "A developer wants to dynamically replace the name of the host element in HTL based on the titleLevel property from the model. What should the correct HTL syntax be to achieve this?",
    "answers": [
      {
        "text": "<div data-sly-attribute= “${titleLevel}”></div>",
        "response": false
      },
      {
        "text": "<h1 data-sly-use.titleLevel=\"${titleLevel}\" @html=\"unsafe\">${titleLevel}</h1>",
        "response": false
      },
      {
        "text": "<h1 data-sly-use.element= “${titleLevel}”></h1>",
        "response": false
      },
      {
        "text": "<h1 data-sly-element= “${titleLevel}” @html=\"unsafe\"></h1>",
        "response": true
      }
    ],
    "explanation": "✅ data-sly-element is the correct HTL (Sightly) attribute used to dynamically set the tag name of the HTML element based on a model property (such as h1, h2, h3, etc.). ✅ Using @html=\"unsafe\" allows the element name to be interpreted as raw HTML, making dynamic replacement possible. ❌ data-sly-use.titleLevel is invalid in this context — data-sly-use is meant for importing models, not dynamically setting tag names. ❌ data-sly-attribute is used for dynamic attributes (like id, class, href), not for replacing element names. ❌ data-sly-use.element is an incorrect syntax — data-sly-use is only for model initialization, not tag manipulation.",
    "resources": [
      "Adobe Official Documentation – HTL Dynamic Element Replacement (data-sly-element)"
    ]
  },
  {
    "title": "A developer needs to create an index with multiple properties and ensure it is updated asynchronously. Which type of index should be created?",
    "answers": [
      {
        "text": "Lucene Index",
        "response": true
      },
      {
        "text": "Solr Index",
        "response": false
      },
      {
        "text": "JCR SQL2 Index",
        "response": false
      },
      {
        "text": "Property Index",
        "response": false
      }
    ],
    "explanation": "✅ Lucene Index is the correct choice when creating an index that: Indexes multiple properties across nodes, Supports full-text search, Allows asynchronous updates (meaning indexing happens in the background, improving performance). ❌ Property Index is only suitable for indexing a single property within a node, not multiple properties. ❌ Solr Index is not natively supported by AEM out of the box — it requires external integration. It's powerful but not the standard recommendation for normal AEM JCR indexing. ❌ JCR SQL2 Index is a query language (like SQL), not a type of index — it is used to query indexed data, not create indexes.",
    "resources": [
      "Adobe Official Documentation – Defining Lucene Indexes in AEM"
    ]
  },
  {
    "title": "When configuring a logger for SAML authentication in AEM, which value is required for the Logger property?",
    "answers": [
      {
        "text": "Debug",
        "response": false
      },
      {
        "text": "com.adobe.granite.auth.saml",
        "response": true
      },
      {
        "text": "com.adobe.sling.auth.saml",
        "response": false
      },
      {
        "text": "com.adobe.auth.saml",
        "response": false
      }
    ],
    "explanation": "✅ com.adobe.granite.auth.saml is the correct value for the Logger property when configuring logging for SAML authentication in AEM. It allows administrators and developers to track and debug the behavior of the SAML Authentication Handler. This logger class belongs to the Granite framework, which manages AEM’s SAML authentication. ❌ Debug is not a valid logger category — it is a log level, not a logger path. ❌ com.adobe.auth.saml is an incorrect package name — Adobe’s official namespace is granite.auth.saml. ❌ com.adobe.sling.auth.saml is wrong — Sling handles authentication generally but not AEM's specific SAML support.",
    "resources": [
      "Adobe Official Documentation – Configuring SAML Authentication Handler in AEM"
    ]
  },
  {
    "title": "When exporting an Experience Fragment to JSON, which selector should be used?",
    "answers": [
      {
        "text": "long-text",
        "response": false
      },
      {
        "text": "plain",
        "response": true
      },
      {
        "text": "text",
        "response": false
      }
    ],
    "explanation": "✅ When exporting an Experience Fragment to JSON, the selector that must be used is plain. This ensures the raw JSON structure of the Experience Fragment is retrieved, without HTML decoration or rich text formatting. It is mainly used in headless CMS scenarios or SPA integrations where you need pure structured JSON. ❌ text and long-text selectors do not exist as valid JSON export options in AEM for Experience Fragments.",
    "resources": [
      "Adobe Official Documentation – Delivering Experience Fragments to External Channels",
      "Adobe Official Documentation – Content Fragments and Experience Fragments"
    ]
  },
  {
    "title": "What should be the resourceType (or node type) for an OSGi configuration node in the repository?",
    "answers": [
      {
        "text": "sling:osgiConfig",
        "response": true
      },
      {
        "text": "crx:osgiConfig",
        "response": false
      },
      {
        "text": "jcr:osgiConfig",
        "response": false
      }
    ],
    "explanation": "✅ sling:osgiConfig is the correct node type for storing OSGi configurations inside the AEM repository. It is recognized by the Sling OSGi installer service. Any configuration stored under a node of type sling:osgiConfig is automatically picked up and installed into the running OSGi container at runtime. ❌ crx:osgiConfig is not a valid node type — CRX is the repository name but does not define configuration nodes. ❌ jcr:osgiConfig is also incorrect — JCR node types are related to basic structures (like jcr:content, jcr:primaryType) but not specific for OSGi configurations.",
    "resources": [
      "Adobe Official Documentation – OSGi Configuration Deployment in AEM"
    ]
  },
  {
    "title": "A new AEM developer is trying to display a page heading and needs to know the correct syntax for accessing the property of a variable. This method will be used to display several page elements. Which two code examples show the correct syntax for accessing a property of a variable in AEM HTL? (Choose two.)",
    "answers": [
      {
        "text": "${page[heading]}",
        "response": false
      },
      {
        "text": "${page.heading}",
        "response": true
      },
      {
        "text": "${page{'heading'}}",
        "response": false
      },
      {
        "text": "${page['heading']}",
        "response": true
      }
    ],
    "explanation": "✅ ${page.heading}: The standard and most common syntax to access a property (like heading) from a variable (like page) in HTL. ✅ ${page['heading']}: Bracket notation is also valid and allows dynamic property access — especially useful when property names are not hardcoded or are dynamic. ❌ ${page[heading]}: This would try to access a variable named heading, not the string \"heading\" — hence incorrect for this use case. ❌ ${page{'heading'}}: This is invalid syntax — HTL uses [] brackets for dynamic access, not {} braces.",
    "resources": [
      "Adobe Official Documentation – HTL Expression Language"
    ]
  },
  {
    "title": "Which URI should be used to configure a Flush Agent for a dispatcher listening on port 8080?",
    "answers": [
      {
        "text": "http://<dispatcherHost>:8080/dispatcher/cache.invalidate",
        "response": false
      },
      {
        "text": "http://<dispatcherHost>:8080/invalidate.cache",
        "response": false
      },
      {
        "text": "http://<dispatcherHost>:8080/dispatcher/invalidate.cache",
        "response": true
      },
      {
        "text": "http://<dispatcherHost>:8080/cache.invalidate",
        "response": false
      }
    ],
    "explanation": "The correct URI for Dispatcher Flush Agent configuration is /dispatcher/invalidate.cache. Dispatcher listens specifically at this endpoint (/dispatcher/invalidate.cache) for cache invalidation requests. This ensures that when a page is activated or deactivated, the Dispatcher properly invalidates or flushes the corresponding cached resources. ❌ /cache.invalidate and /invalidate.cache are invalid — they do not match the Dispatcher’s expected listening endpoint. ❌ /dispatcher/cache.invalidate is an incorrect path format.",
    "resources": [
      "Adobe Official Documentation – Invalidating Cached Pages From AEM",
      "Adobe Official Documentation – Configuring Dispatcher Flush Agents"
    ]
  },
  {
    "title": "Which front-end development workflow tool allows a developer to style and develop a site based on the static output of AEM web pages within the ui.frontend module?",
    "answers": [
      {
        "text": "Webpack",
        "response": true
      },
      {
        "text": "Storybook",
        "response": false
      },
      {
        "text": "OSGi Services",
        "response": false
      },
      {
        "text": "Client Library Generation",
        "response": false
      }
    ],
    "explanation": "✅ Webpack is the correct front-end tool used within the ui.frontend module of an AEM project (especially projects based on modern archetypes like 27+). Webpack builds and bundles front-end resources such as JavaScript, CSS, and static assets. It allows hot-reloading, development with static outputs, and optimizations for serving content faster when integrating with AEM pages. Webpack is typically started using commands like npm run dev or npm run build. ❌ Storybook is used for isolated component development and documentation, but it does not build static sites from AEM outputs. ❌ OSGi Services are backend services in AEM, unrelated to frontend development tooling. ❌ Client Library Generation refers to AEM’s mechanism for aggregating and serving client-side libraries, not a developer-facing build tool like Webpack.",
    "resources": [
      "Adobe Official Documentation – Frontend Development Workflow with Webpack"
    ]
  },
  {
    "title": "What should be the packageType for immutable (app) packages in a Maven project?",
    "answers": [
      {
        "text": "<packageType>application</packageType>",
        "response": true
      },
      {
        "text": "<packageType>content</packageType>",
        "response": false
      },
      {
        "text": "<packageType>container</packageType>",
        "response": false
      },
      {
        "text": "<packageType>code</packageType>",
        "response": false
      }
    ],
    "explanation": "✅ <packageType>application</packageType> is the correct value to be used when defining immutable code packages in AEM Maven projects. Immutable packages (also called \"application packages\") are intended to contain compiled code, client libraries, and OSGi configurations, but no content that needs regular authoring updates. These packages are deployed immutably in AEM as a Cloud Service — meaning they are tightly controlled and not modified post-deployment. ❌ <packageType>container is used when grouping multiple sub-packages (nested content or code packages), not for immutable application code directly. ❌ <packageType>content refers to mutable content (e.g., pages, assets, editable templates) — not appropriate for immutable \"app\" code. ❌ <packageType>code — invalid — there is no official code packageType recognized by AEM or Maven.",
    "resources": [
      "Adobe Official Documentation – Defining Immutable Application Packages"
    ]
  },
  {
    "title": "When setting up filters for an AEM instance, which should be the first filter in the dispatcher.any file if best practices are followed?",
    "answers": [
      {
        "text": "{ /type \"allow\" /glob \"*\" }",
        "response": false
      },
      {
        "text": "{ /type \"deny\" /glob \"*\" }",
        "response": true
      },
      {
        "text": "{ /type \"allow\" /all \"*\" }",
        "response": false
      },
      {
        "text": "{ /type \"deny\" /all \"*\" }",
        "response": false
      }
    ],
    "explanation": "✅ As per Dispatcher security best practices, the first rule in the /filter section of dispatcher.any must be a deny-all rule: { /type \"deny\" /glob \"*\" }. This approach ensures that: No requests are allowed by default. Only explicitly allowed URLs will be whitelisted in subsequent rules. This default deny setup dramatically improves security, preventing accidental exposure of sensitive URLs or unprotected AEM endpoints. ❌ Allow-all rules first (allow /glob \"*\" or allow /all \"*\") are very insecure — they would open up all resources. ❌ Deny rules on /all instead of /glob are less standard — glob is preferred for pattern matching in Dispatcher rules.",
    "resources": [
      "Adobe Official Documentation – Dispatcher Security Checklist",
      "Adobe Official Documentation – Dispatcher Configuration: Filters"
    ]
  },
  {
    "title": "When applying a custom workflow model to multiple assets or pages, a separate workflow instance is started for each item. Which property should be enabled to ensure that only a single workflow instance is initiated, regardless of the number of selected assets or pages?",
    "answers": [
      {
        "text": "Multi-Resource Helper",
        "response": false
      },
      {
        "text": "Multi-Resource Support",
        "response": true
      },
      {
        "text": "Transient Workflow",
        "response": false
      }
    ],
    "explanation": "✅ Multi-Resource Support is a property available in workflow models that enables a single workflow instance to process multiple payloads (assets or pages) simultaneously. This significantly improves performance and reduces load on the AEM instance when handling bulk operations. ❌ Multi-Resource Helper is not an actual property or configuration in AEM workflows — it’s an invalid/fictional option. ❌ Transient Workflow relates to temporary workflows that do not persist history to the JCR (to improve system performance), but it does not merge multiple assets into one instance.",
    "resources": [
      "Adobe Official Documentation – Multi-Resource Support in AEM Workflows",
      "Adobe Official Documentation – Creating Workflow model"
    ]
  },
  {
    "title": "A developer needs to map a React image component to a corresponding AEM image component. Which code should the developer use?",
    "answers": [
      {
        "text": "RefTo(Image, ImageEditConfig)('wknd-spa-react/components/image');",
        "response": false
      },
      {
        "text": "MapTo('wknd-spa-react/components/image')(Image, ImageEditConfig);",
        "response": true
      },
      {
        "text": "MapTo(Image, ImageEditConfig)('wknd-spa-react/components/image');",
        "response": false
      },
      {
        "text": "RefTo('wknd-spa-react/components/image')(Image, ImageEditConfig);",
        "response": false
      }
    ],
    "explanation": "✅ MapTo is the correct method for mapping a React SPA component to an AEM resourceType. The correct syntax for MapTo is: MapTo('resourceType')(ReactComponent, EditConfig); First argument: the AEM resourceType ('wknd-spa-react/components/image'), Second argument: the React component (Image) and optional edit configuration (ImageEditConfig). ❌ RefTo is used differently — mainly for cross-referencing already mapped components inside SPA components, not for initial mapping.",
    "resources": [
      "Adobe Official Documentation – Mapping Components Using MapTo"
    ]
  },
  {
    "title": "In AEM, if a developer needs a feature to explicitly clear Dispatcher resources, which method is preferred?",
    "answers": [
      {
        "text": "Delete cache manually via filesystem",
        "response": false
      },
      {
        "text": "Use Dispatcher Flush Agent",
        "response": true
      },
      {
        "text": "Use Sling Content Distribution",
        "response": false
      },
      {
        "text": "Restart the Dispatcher",
        "response": false
      }
    ],
    "explanation": "✅ Dispatcher Flush Agent is the Adobe-recommended method to explicitly and safely clear or invalidate cached resources at the Dispatcher layer. When content is activated or modified, the Flush Agent sends an HTTP request (usually to /dispatcher/invalidate.cache) to the Dispatcher to trigger cache invalidation. It is automated, controlled, and scalable, making it the best practice for cache management in production systems. ❌ Restarting the Dispatcher is inefficient and highly discouraged for regular cache invalidation because it can cause downtime. ❌ Deleting cache manually via filesystem is risky, error-prone, and not a scalable practice — especially across multiple Dispatcher instances. ❌ Sling Content Distribution is used for content synchronization between AEM instances, not for Dispatcher cache management.",
    "resources": [
      "Adobe Official Documentation – Configuring Dispatcher Flush Agents",
      "Adobe Official Documentation – Dispatcher Cache Invalidation"
    ]
  },
  {
    "title": "A front-end developer working on an AEM SPA project is unable to see a property that should be exposed by a component added to the page. Which option would provide information on whether the required property is exposed by the Sling Model?",
    "answers": [
      {
        "text": "[homepage-path]/sling.json",
        "response": false
      },
      {
        "text": "[homepage-path]/content.json",
        "response": false
      },
      {
        "text": "[homepage-path]/sling-model.json",
        "response": false
      },
      {
        "text": "[homepage-path]/model.json",
        "response": true
      }
    ],
    "explanation": "✅ [homepage-path]/model.json is the correct endpoint to inspect the Sling Model Exporter output in an AEM SPA project. It returns the serialized JSON representation of the page and its components based on the Sling Models exposed for SPA consumption. If a property (e.g., title, image, description) isn't showing here, then it likely means it’s not properly exposed in the corresponding Sling Model. ❌ [homepage-path]/sling.json provides a JCR structure serialization, not the model exported JSON — it’s more raw and not useful for SPA data binding. ❌ [homepage-path]/sling-model.json is not a valid standard AEM endpoint — typo/misunderstanding. ❌ [homepage-path]/content.json does not exist as a standard export either — invalid for Sling Model checks.",
    "resources": [
      "Adobe Official Documentation – Sling Model Exporter for AEM SPA"
    ]
  },
  {
    "title": "A developer wants to change the log level for a custom API. Which OSGi configuration should the developer modify?",
    "answers": [
      {
        "text": "Apache Sling Logging Configuration",
        "response": true
      },
      {
        "text": "Apache Sling Logging Writer Configuration",
        "response": false
      },
      {
        "text": "Apache Sling Log Tracker Service",
        "response": false
      },
      {
        "text": "Adobe Granite Log Analysis Service",
        "response": false
      }
    ],
    "explanation": "✅ Apache Sling Logging Configuration is the correct OSGi configuration that allows developers to: Create custom loggers for specific packages or classes, Adjust log levels (e.g., DEBUG, INFO, WARN, ERROR) for different parts of the application, Redirect logs into custom files if necessary. This is how you control logging granularity for custom APIs, backend services, or any Java classes inside AEM. ❌ Adobe Granite Log Analysis Service is used for analyzing existing logs (e.g., tailing, monitoring) — not for configuring logging levels. ❌ Apache Sling Log Tracker Service monitors logs dynamically but does not set log levels. ❌ Apache Sling Logging Writer Configuration defines how and where log messages are written, but not the log level or logger category creation.",
    "resources": [
      "Adobe Official Documentation – Configuring Log Support"
    ]
  },
  {
    "title": "What is the default response from the Dispatcher if a URL is denied based on the /filter property configuration?",
    "answers": [
      {
        "text": "400",
        "response": false
      },
      {
        "text": "404",
        "response": true
      },
      {
        "text": "401",
        "response": false
      },
      {
        "text": "403",
        "response": false
      }
    ],
    "explanation": "✅ In AEM Dispatcher, if a request is denied based on /filter rules, the Dispatcher does not forward the request to AEM. Instead, it immediately returns a 404 Not Found response to the client. Why 404? From Dispatcher’s point of view, the resource simply \"does not exist\" because it was intentionally filtered out. ❌ 401 Unauthorized is used when authentication is required, but the client has not provided credentials — not applicable here. ❌ 403 Forbidden would imply the resource exists but access is forbidden — but Dispatcher treats denied requests as missing. ❌ 400 Bad Request would imply the client sent a malformed request — not the case here. Thus, by default, Dispatcher returns 404 when a URL is denied via filters.",
    "resources": [
      "Adobe Official Documentation – Dispatcher Example Filter Deny"
    ]
  },
  {
    "title": "An AEM developer is creating a custom component to display information about images (name, size, date taken) within an app called 'snow.' A folder has been created under /apps/snow/components named custom-component. Which file must be created inside the folder to hold the component definition?",
    "answers": [
      {
        "text": ".content.xml",
        "response": true
      },
      {
        "text": "_cq_edit_dialog",
        "response": false
      },
      {
        "text": "dialog.xml",
        "response": false
      }
    ],
    "explanation": ".content.xml is the file that defines the component's node properties inside JCR (Java Content Repository). It sets important metadata such as sling:resourceType, jcr:title, componentGroup, etc. This XML defines the component itself inside the repository under /apps/snow/components/custom-component. ❌ dialog.xml is wrong — dialogs are usually defined inside a _cq_dialog folder and rendered via Touch UI dialogs, not directly by a standalone dialog.xml. ❌ _cq_edit_dialog is a folder or node used to define the Touch UI Dialog structure (and inside it there are field definitions), but it is not the actual component definition file.",
    "resources": [
      {
        "text": "Adobe Official Documentation – AEM Components Overview",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/developing/components/components"
      }
    ]
  },
  {
    "title": "Which file is the default file to store the Dispatcher configuration?",
    "answers": [
      {
        "text": "dispatcher.config",
        "response": false
      },
      {
        "text": "dispatcher.all",
        "response": false
      },
      {
        "text": "dispatcher.any",
        "response": true
      },
      {
        "text": "dispatcher.conf",
        "response": false
      }
    ],
    "explanation": "dispatcher.any is the default configuration file for AEM Dispatcher. It contains all filter rules, cache settings, renders, statistics, and other Dispatcher behavior configurations. ❌ dispatcher.config, dispatcher.conf, and dispatcher.all are invalid file names in official Dispatcher documentation and setups.",
    "resources": [
      {
        "text": "Adobe Official Documentation – Dispatcher Configuration Overview",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-dispatcher/using/configuring/dispatcher-configuration"
      },
      {
        "text": "Adobe Official Documentation – Installing Dispatcher",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-dispatcher/using/getting-started/dispatcher-install"
      }
    ]
  },
  {
    "title": "An AEM developer has created a custom component and wants to start using it on a page within a local AEM instance. The developer currently has no way to add the component yet. Which Maven command should the developer run to deploy the code to the instance?",
    "answers": [
      {
        "text": "$mvn update -PautolnstallSinglePackage",
        "response": false
      },
      {
        "text": "$mvn clean install -PautolnstallSinglePackage",
        "response": true
      },
      {
        "text": "$mvn install -PautolnstallSinglePackage",
        "response": false
      },
      {
        "text": "$mvn update install -PautolnstallSinglePackage",
        "response": false
      }
    ],
    "explanation": "The correct Maven command is mvn clean install -PautoInstallSinglePackage. clean → Deletes the previous build artifacts to ensure a fresh build. install → Compiles the code, packages it, and installs it into the local Maven repository. -PautoInstallSinglePackage → Tells Maven to automatically install the generated all-package (the complete AEM package) onto the local AEM instance. ❌ update install and update commands do not exist in standard Maven commands. ❌ mvn install -PautoInstallSinglePackage would install but without a clean build — risking leftover artifacts causing errors.",
    "resources": [
      {
        "text": "Adobe Official Documentation – How to Build AEM Projects using Apache Maven",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/developing/devtools/ht-projects-maven"
      }
    ]
  },
  {
    "title": "A developer wants to use the AEM Project Archetype for setting up a minimal, best-practice-based AEM project. The AEM Project Archetype is based on which build system template?",
    "answers": [
      {
        "text": "Gradle Build Template",
        "response": false
      },
      {
        "text": "Maven Project Template",
        "response": true
      },
      {
        "text": "Node.js Project Template",
        "response": false
      },
      {
        "text": "Webpack Project Template",
        "response": false
      }
    ],
    "explanation": "The AEM Project Archetype is based on Apache Maven — a Java-based build automation tool widely used for building AEM applications. It structures the project according to best practices with clearly separated modules (core, ui.apps, ui.content, dispatcher, etc.). ❌ Webpack is used for front-end bundling (CSS/JS), not project setup for AEM backend. ❌ Node.js Project Template would be for pure JavaScript applications, not AEM. ❌ Gradle Build Template is another build tool (popular in Android), but not used for standard AEM project generation.",
    "resources": [
      {
        "text": "Adobe Official Documentation – AEM Project Archetype Overview",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-core-components/using/developing/archetype/overview"
      }
    ]
  },
  {
    "title": "An AEM developer wants to load CSS files from a client library into a webpage. The developer has completed most of the code but needs to know what to put in the missing space. Which attribute should fill the blank in this code example? <sly _______ =\"${clientlib.css @ categories='myCategory'}\"/>",
    "answers": [
      {
        "text": "data-sly-test",
        "response": false
      },
      {
        "text": "data-sly-call",
        "response": true
      },
      {
        "text": "data-sly-get",
        "response": false
      },
      {
        "text": "data-sly-use",
        "response": false
      }
    ],
    "explanation": "data-sly-call is used in HTL (Sightly) when you want to invoke a template or function — like loading client libraries dynamically (CSS or JS). In this case, ${clientlib.css @ categories='myCategory'} calls the CSS clientlib rendering template. ❌ data-sly-test is used for conditional rendering (e.g., if-else logic) — not for calling templates. ❌ data-sly-use is used to import Java classes, JavaScript, or Sling Models, not to call templates directly. ❌ data-sly-get is used to retrieve properties from a model — not for calling anything.",
    "resources": [
      {
        "text": "Adobe Official Documentation – HTL Specification: Calling Templates",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-htl/content/specification#calling-templates"
      }
    ]
  },
  {
    "title": "Which log file typically contains the cache request, cache invalidation ?",
    "answers": [
      {
        "text": "error.log",
        "response": false
      },
      {
        "text": "dispatcher.log",
        "response": true
      },
      {
        "text": "access.log",
        "response": false
      },
      {
        "text": "request.log",
        "response": false
      }
    ],
    "explanation": "✅ dispatcher.log is the correct log file that captures: Cache requests (cache hits, misses, invalidations), Cache flush operations, Detailed Dispatcher behavior for serving pages, assets, and handling invalidation rules. ❌ error.log records general system errors and OSGi bundle errors, not Dispatcher cache behavior. Also internal AEM cache operations (like Sling caches, JCR caches). ❌ request.log logs HTTP request and response data for the AEM instance itself (status codes, timing), not Dispatcher cache handling. ❌ access.log is typically an Apache or web server log capturing raw HTTP access data, but not cache behavior details.",
    "resources": [
      {
        "text": "Adobe Official Documentation – Configuring Dispatcher",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-dispatcher/using/configuring/dispatcher-configuration"
      }
    ]
  },
  {
    "title": "An AEM developer wants to create a Content Fragment Model. The option to do so is not available. The developer wants to make sure the model stays local to the project. What does the developer need to do to have the option to create a Content Fragment model?",
    "answers": [
      {
        "text": "Extend the ContentFragmentModels class",
        "response": false
      },
      {
        "text": "Add an instance of the ContentFragmentModels class",
        "response": false
      },
      {
        "text": "Enable Content Fragment Models through the Configuration Browser",
        "response": true
      }
    ],
    "explanation": "In AEM, Content Fragment Models are governed by a configuration that must be enabled manually for the site or folder. To enable this: Go to Tools → General → Configuration Browser. Create or select a configuration container. Check 'Enable Content Fragment Models'. Once enabled, authors can create and manage Content Fragment Models under the selected site structure.",
    "resources": [
      {
        "text": "Adobe Official Documentation – Content Fragment Models",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/assets/content-fragments/content-fragments-models"
      }
    ]
  },
  {
    "title": "Users have requested on an AEM-based website to have the ability to sign in to the site using their social media accounts. Which authentication handler must be enabled to accomplish this task?",
    "answers": [
      {
        "text": "AEM Platform Authentication Hander",
        "response": false
      },
      {
        "text": "Adobe Granite OAuth Authentication Provider",
        "response": false
      },
      {
        "text": "AEM Communities Social OAuth Provider",
        "response": false
      },
      {
        "text": "Adobe Granite OAuth Authentication Handler",
        "response": true
      }
    ],
    "explanation": "✅ Adobe Granite OAuth Authentication Handler is the correct handler that supports OAuth 2.0 authentication flows in AEM. It allows integration with external OAuth providers (such as Google, Facebook, LinkedIn, etc.) to enable social media login functionality. ❌ AEM Platform Authentication Handler is a general authentication mechanism for internal user authentication, not OAuth-based. ❌ AEM Communities Social OAuth Provider was used in older Community modules — it is deprecated and not the general-purpose OAuth handler anymore. ❌ Adobe Granite OAuth Authentication Provider — this name sounds plausible but the correct official service is the Authentication Handler, not 'Provider'.",
    "resources": [
      {
        "text": "Adobe Official Documentation – AEM OAuth Authentication Handler",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/security/saml-2-0-authenticationhandler"
      }
    ]
  },
  {
    "title": "An AEM SPA projects, the PageModelManager leverages the JSON Model Exporter. Which two meta fields are exposed through the exporter? (Choose two.)",
    "answers": [
      {
        "text": "type",
        "response": true
      },
      {
        "text": "resource",
        "response": false
      },
      {
        "text": "children",
        "response": true
      },
      {
        "text": "parent",
        "response": false
      }
    ],
    "explanation": "✅ type: This field represents the Sling resource type of the exported model (for example, core/wcm/components/text/v2/text). It's critical for mapping the backend component to the frontend SPA component. ✅ children: This field contains child resources/components under the exported resource. It allows the PageModelManager to build the complete page structure dynamically for SPAs. ❌ resource: There is no generic 'resource' field exported in the JSON model — properties are exposed individually, not as a single resource. ❌ parent: The JSON model does not automatically expose a 'parent' field in the serialized output. Parent relationships are determined by the structure but not directly exported.",
    "resources": [
      {
        "text": "Adobe Official Documentation – SPA Page Component in AEM",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/developing/spas/spa-page-component"
      },
      {
        "text": "Adobe Official Documentation – Sling Model Exporter",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-learn/foundation/development/understand-sling-model-exporter"
      }
    ]
  },
  {
    "title": "Which option should be used to synchronize user data across publish servers in a publish farm?",
    "answers": [
      {
        "text": "Sling CURL",
        "response": false
      },
      {
        "text": "Sling Replication Agents",
        "response": false
      },
      {
        "text": "Sling Distribution",
        "response": true
      },
      {
        "text": "Replication Agents",
        "response": false
      }
    ],
    "explanation": "✅ Sling Distribution is the correct mechanism for synchronizing user data, content, and other resources between AEM instances, particularly across multiple publish servers in a publish farm setup. It provides reliable, asynchronous, and scalable distribution of resources using agents and endpoints. ❌ Sling CURL is not an official feature — it's just a generic HTTP command and not designed for automatic synchronization. ❌ Replication Agents are mainly used for replicating content from author to publish or author to dispatcher — not for publish-to-publish synchronization. ❌ Sling Replication Agents — there is no such standard service named like this in AEM.",
    "resources": [
      {
        "text": "Adobe Official Documentation – User Synchronization Across Publish Farms",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/security/sync"
      }
    ]
  },
  {
    "title": "When using a hybrid implementation, which format does the Sling Model Exporter support for rendering AEM content using custom business logic?",
    "answers": [
      {
        "text": "JSON",
        "response": true
      },
      {
        "text": "HTL",
        "response": false
      },
      {
        "text": "HTML",
        "response": false
      }
    ],
    "explanation": "✅ Sling Model Exporter is primarily used to serialize Sling Models into JSON format. This is crucial when building hybrid applications (like SPAs) where backend AEM content must be exposed as structured JSON for consumption by front-end frameworks (React, Angular, etc.). ❌ HTML rendering is handled separately through standard HTL templates, not by Sling Model Exporters. ❌ HTL is a server-side templating language for rendering HTML, but not a serialized format or model export format.",
    "resources": [
      {
        "text": "Adobe Official Documentation – Understand Sling Model Exporter",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-learn/foundation/development/understand-sling-model-exporter"
      },
      {
        "text": "Adobe Official Documentation – Develop Sling Model Exporters",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-learn/foundation/development/develop-sling-model-exporter"
      }
    ]
  },
  {
    "title": "A new AEM developer wants to create a workflow model programmatically. The developer needs to create a folder called workflowdrafts in the correct location within AEM. What should the complete path to the model be?",
    "answers": [
      {
        "text": "/var/models/workflowdrafts",
        "response": false
      },
      {
        "text": "/var/packages/workflow/models/workflowdrafts",
        "response": false
      },
      {
        "text": "/var/workflow/models/workflowdrafts",
        "response": true
      },
      {
        "text": "/var/workflow/workflowdrafts",
        "response": false
      }
    ],
    "explanation": "In AEM, workflow models are stored under the path /var/workflow/models. When a developer wants to create a draft version or a new model programmatically, the model structure should be placed inside /var/workflow/models/. ❌ /var/models/workflowdrafts is not a valid structure for workflows in AEM — this path would not be recognized. ❌ /var/workflow/workflowdrafts skips the important /models node, which groups workflow definitions. ❌ /var/packages/workflow/models/workflowdrafts does not exist for workflows — packages are unrelated.",
    "resources": [
      {
        "text": "Adobe Official Documentation – Creating Workflow Models",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/developing/extending-aem/extending-workflows/workflows-models"
      },
      {
        "text": "Adobe Official Documentation – Variables in AEM Workflows",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/developing/extending-aem/extending-workflows/using-variables-in-aem-workflows"
      }
    ]
  },
  {
    "title": "What needs to be run to produce the clientlib-site and clientlib-dependencies client libraries into the ui.apps back-end module?",
    "answers": [
      {
        "text": "npm clean install -PautoinstallPackage",
        "response": false
      },
      {
        "text": "mvn run dev",
        "response": false
      },
      {
        "text": "npm run dev",
        "response": true
      },
      {
        "text": "mvn clean install -PautoinstallPackage",
        "response": false
      }
    ],
    "explanation": "npm run dev is the correct command. It builds the front-end assets (JavaScript, CSS) for the SPA or frontend module. It produces the clientlib-site and clientlib-dependencies, which are then packaged into the ui.apps back-end module for AEM to serve. ❌ mvn clean install -PautoinstallPackage would deploy the full Maven project (Java, OSGi bundles, front-end packaged artifacts) but does not itself build the frontend resources separately. ❌ npm clean install -PautoinstallPackage — invalid command syntax (mixing npm and Maven). ❌ mvn run dev — also invalid command for Maven (no run dev goal).",
    "resources": [
      {
        "text": "Adobe Official Documentation – AEM Project Archetype Frontend Module",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-core-components/using/developing/archetype/overview#frontend-module"
      },
      {
        "text": "Adobe Official Documentation – Using Client-Side Libraries",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/developing/introduction/clientlibs"
      }
    ]
  },
  {
    "title": "For a default installation of AEM, on which port does the Author instance run?",
    "answers": [
      {
        "text": "4501",
        "response": false
      },
      {
        "text": "4504",
        "response": false
      },
      {
        "text": "4502",
        "response": true
      },
      {
        "text": "4503",
        "response": false
      }
    ],
    "explanation": "✅ In a default AEM installation, the Author instance (used for content creation, site administration, and editing) runs on port 4502. ❌ 4503 is the default port for the Publish instance, which serves final content to end-users. ❌ 4501 and ❌ 4504 are not used by default in standard AEM setups. Author Environment → Default: http://localhost:4502, Publish Environment → Default: http://localhost:4503.",
    "resources": [
      {
        "text": "Adobe Official Documentation – AEM Installation Overview",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-guides/using/install-guide/on-prem-ig/download-install-upgrade-aemg/download-install-aem"
      },
      {
        "text": "Adobe Official Documentation – Deploying and Maintaining AEM",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65-lts/content/implementing/deploying/deploying/deploy"
      }
    ]
  },
  {
    "title": "The structure section of an editable template contains a locked component. What happens to the content of that component when a developer unlocks it?",
    "answers": [
      {
        "text": "The content is moved to the initial section of the editable template",
        "response": true
      },
      {
        "text": "The content stays in the same place but it ignored on pages using the template",
        "response": false
      },
      {
        "text": "The content is copied to the initial section of the editable template.",
        "response": false
      },
      {
        "text": "The content is deleted after confirmation from the template author.",
        "response": false
      }
    ],
    "explanation": "When a locked component inside the structure section of an editable template is unlocked, the component's content is automatically moved to the initial content of the editable template (/conf/.../settings/wcm/templates/.../initial). This preserves authored content without deleting it. The initial content becomes available for authors to modify freely on pages created from the template. ❌ The content is not deleted after unlocking. ❌ The content is not ignored. ❌ It is moved (not simply copied) into the initial content area to maintain integrity and allow edits.",
    "resources": [
      {
        "text": "Adobe Official Documentation – Editable Templates and Structure Behavior",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/developing/platform/templates/page-templates-editable"
      }
    ]
  },
  {
    "title": "A folder was created as a configuration folder for the authoring environment within an AEM instance. How should this folder be named?",
    "answers": [
      {
        "text": ".config",
        "response": false
      },
      {
        "text": "autor.config",
        "response": false
      },
      {
        "text": "conf.author",
        "response": false
      },
      {
        "text": "config.author",
        "response": true
      }
    ],
    "explanation": "✅ In AEM, when setting up environment-specific configurations (for example, different settings for Author and Publish), the configuration folders must follow strict naming conventions. ✅ The correct folder for the authoring environment must be named config.author. It ensures that AEM correctly picks up and applies the configuration when it is running in author runmode. ❌ autor.config is a misspelled word — invalid in AEM. ❌ conf.author would be incorrect — conf is used for Content Fragments and Editable Templates, not for OSGi configuration folders. ❌ .config alone is not sufficient and is invalid for environment-specific configurations.",
    "resources": [
      {
        "text": "Adobe Official Documentation – Configuring OSGi for AEM as a Cloud Service",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/deploying/configuring-osgi"
      },
      {
        "text": "Adobe Official Documentation – Configuring OSGi for AEM 6.5",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/deploying/configuring/configuring-osgi"
      }
    ]
  },
  {
    "title": "Which log file must be checked to see the response details for each request handled by an AEM instance?",
    "answers": [
      {
        "text": "Dispatcher log",
        "response": false
      },
      {
        "text": "Request Log",
        "response": true
      },
      {
        "text": "Stout Log",
        "response": false
      },
      {
        "text": "Debug Log",
        "response": false
      }
    ],
    "explanation": "The Request Log (request.log) captures HTTP request and response information for each request processed by an AEM instance. It includes details like the request method (GET, POST), URI, response time, and HTTP status codes (200, 404, 500, etc.). ❌ Dispatcher Log records cache behavior, cache hits/misses, and invalidations on the Dispatcher (not AEM instance requests). ❌ Debug Log (part of error.log at DEBUG level) provides detailed system-level debugging messages, not clean request/response traces. ❌ Stout Log (stdout.log) captures standard output (console logs) from the JVM — not structured request information.",
    "resources": [
      {
        "text": "Adobe Official Documentation – AEM Logging Overview",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/deploying/configuring/configure-logging"
      },
      {
        "text": "Adobe Official Documentation – Logging for AEM as a Cloud Service",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/developing/logging"
      }
    ]
  },
  {
    "title": "A new AEM administrator needs to know the correct URL path to access the Configuration tab of the Web Console on a local AEM instance. Which path should the administrator use?",
    "answers": [
      {
        "text": "/webConsole/configMgr",
        "response": false
      },
      {
        "text": "/system/console/configMgr",
        "response": true
      },
      {
        "text": "/console/configMgr",
        "response": false
      }
    ],
    "explanation": "✅ /system/console/configMgr is the correct URL path to access the OSGi Configuration Manager in AEM. This interface allows you to view, edit, and manage all available OSGi configurations (like authentication, replication agents, indexing, dispatcher flush agents, etc.). ❌ /webConsole/configMgr and /console/configMgr are invalid paths — they will result in 404 Not Found errors if entered.",
    "resources": [
      {
        "text": "Adobe Official Documentation – AEM Web Console",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/deploying/configuring/web-console"
      }
    ]
  },
  {
    "title": "An AEM developer is creating a custom component and needs the Sling Model to be automatically recognized by the JSON Model API. Which interface should the developer implement to complete the missing part in this code? public interface CustomComponent extends ________ { public String getMessage(); }",
    "answers": [
      {
        "text": "ComponentJson",
        "response": false
      },
      {
        "text": "ComponentExporter",
        "response": true
      },
      {
        "text": "ComponentControl",
        "response": false
      }
    ],
    "explanation": "✅ ComponentExporter is the correct interface that a Sling Model must implement to be exported automatically as JSON via the AEM JSON Model API. It allows the model to be consumed by Single Page Applications (SPA) such as React and Angular through the AEM SPA Editor. ❌ ComponentJson is not a recognized Sling Models API interface. ❌ ComponentControl is not part of the Sling Model Exporter — it is invalid in this context.",
    "resources": [
      {
        "text": "Adobe Official Documentation – Develop Sling Model Exporters",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-learn/foundation/development/develop-sling-model-exporter"
      },
      {
        "text": "Adobe Official Documentation – JSON Exporter for Components",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/developing/components/json-exporter"
      }
    ]
  },
  {
    "title": "In an AEM instance, full-text search queries are not working as expected. A developer creates a new node under /oak:index and names it LucenedIndex. Which properties and values must be added to configure this node as a full-text index? (Choose two answers.)",
    "answers": [
      {
        "text": "type: lucene",
        "response": true
      },
      {
        "text": "async: async",
        "response": true
      },
      {
        "text": "includePropertyNames: [full]",
        "response": false
      },
      {
        "text": "type: indexProperty",
        "response": false
      }
    ],
    "explanation": "✅ type: lucene defines that the index should use Lucene indexing, which is necessary for full-text search capabilities in AEM. ✅ async: async allows the index to be updated asynchronously, which is best practice for non-blocking writes and scalability. ❌ includePropertyNames: [full] is not required for basic full-text indexing — it's used for property-based constraints, not global full-text search. ❌ type: indexProperty is invalid — there is no such recognized value for type under /oak:index.",
    "resources": [
      {
        "text": "Adobe Official Documentation – Oak Queries and Indexing",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/deploying/deploying/queries-and-indexing"
      }
    ]
  },
  {
    "title": "A developer needs to create a new component called 'Component A'. Component A must display a list of items, where each item is based on an existing 'Component B' resource type. The tile rendering for each Component B must be different from the default rendering. Additionally, the list of tiles must be reusable by future new components. How should the developer implement this functionality?",
    "answers": [
      {
        "text": "Component A overlays Component B and overwrites the base renderer to facilitate the tiles.",
        "response": false
      },
      {
        "text": "Create a script for tile rendering in Component B and use the data-sly-resource attribute with a Sling selector in Component A to render the tile.",
        "response": true
      },
      {
        "text": "Component A calls the HTL of Component B directly using a data-sly-include attribute.",
        "response": false
      },
      {
        "text": "Component A inherits from Component B and overwrites the base renderer to facilitate the tiles.",
        "response": false
      }
    ],
    "explanation": "Correct approach: Creating a custom rendering script (e.g., tile.html) inside Component B allows you to define a specialized 'tile' display without affecting the default rendering. Then, in Component A, you can use data-sly-resource with a Sling selector (e.g., tile) to render each item differently. This keeps Component B's default view intact and allows reuse of the tile rendering across other components in the future. ❌ Overlaying Component B or inheriting directly would change or complicate the main rendering — not the right approach here. ❌ data-sly-include pulls the whole rendering of Component B directly, not selectively with a different view (tile).",
    "resources": [
      {
        "text": "Adobe Official Documentation – Getting Started with HTL",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-htl/content/getting-started"
      },
      {
        "text": "Adobe Official Documentation – Sightly Component Development",
        "url": "https://experienceleague.adobe.com/docs/events/assets/sightly-component-development.pdf?lang=en"
      }
    ]
  },
  {
    "title": "A developer is viewing this JSON code for a text component in AEM: { \"text\": \"<p>Text</p>\", \"richText\": true, \"type\": \"core/wcm/components/text/v2/text\" }. Which property value is used to map a SPA component to an AEM component?",
    "answers": [
      {
        "text": ":type",
        "response": true
      },
      {
        "text": ":spa",
        "response": false
      },
      {
        "text": ":richText",
        "response": false
      }
    ],
    "explanation": ":type property (actually represented as :type in the JSON model) defines the resourceType of the component. It is used by SPA frameworks (React, Angular) via PageModelManager to map AEM components to their corresponding front-end SPA components. ❌ :spa — no such property exists officially in AEM's JSON export model. ❌ :richText — simply indicates whether the text content is rich text (true/false), not used for component mapping.",
    "resources": [
      {
        "text": "Adobe Official Documentation – JSON Exporter and Mapping Components in SPA",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/developing/components/json-exporter"
      }
    ]
  },
  {
    "title": "Which configuration should be used to resolve domain names and properly route them through the Dispatcher in an AEM setup?",
    "answers": [
      {
        "text": "Apache Global Configuration (httpd.conf)",
        "response": false
      },
      {
        "text": "DNS Server Configuration",
        "response": false
      },
      {
        "text": "Apache Virtual Host Configuration (vhost)",
        "response": true
      },
      {
        "text": "Dispatcher Filter Rules (filter.any)",
        "response": false
      }
    ],
    "explanation": "✅ Apache Virtual Host Configuration (vhost) is responsible for mapping incoming domain names (e.g., www.example.com) to the correct AEM Dispatcher configurations and backend renderers. It determines which AEM site or application the incoming request should reach based on the Host header. Virtual hosts are configured within the Apache web server, typically using <VirtualHost> blocks in a .vhost file. ❌ DNS Server Configuration happens outside of Apache — it resolves domain names to IP addresses but does not handle routing inside Apache. ❌ Dispatcher Filter Rules (filter.any) control which requests are allowed or denied but do not handle domain name routing. ❌ Apache Global Configuration (httpd.conf) sets global server settings but does not specialize in routing domains per project/site.",
    "resources": [
      {
        "text": "Adobe Official Documentation – Dispatcher Virtual Host Configuration",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-dispatcher/using/configuring/dispatcher-configuration#virtual-hosts"
      }
    ]
  },
  {
    "title": "Which configuration takes precedence at runtime, when multiple configurations exist in AEM?",
    "answers": [
      {
        "text": "Repository nodes under /apps/*/config",
        "response": false
      },
      {
        "text": "Repository nodes with type sling:OsgiConfig under /libs/*/config",
        "response": false
      },
      {
        "text": "Configuration that exists in the Web Console",
        "response": true
      },
      {
        "text": "Any .config files from <cq-installation-dir>/crx-quickstart/launchpad/config/... on the local system",
        "response": false
      }
    ],
    "explanation": "✅ In AEM, OSGi configurations modified through the Web Console (/system/console/configMgr) take the highest precedence at runtime. These changes are stored under /apps/system/config, and they override any statically deployed configurations (like in /apps or /libs). Web Console changes are persisted dynamically and applied immediately without redeployment. ❌ Repository nodes in /libs/*/config are considered read-only and are lowest priority. ❌ Repository nodes under /apps/*/config have a higher priority than /libs, but still lower than Web Console runtime configurations. ❌ .config files under crx-quickstart/launchpad/config are used for initial installation but do not override runtime changes dynamically.",
    "resources": [
      {
        "text": "Adobe Official Documentation – OSGi Configuration Management",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/deploying/configuring/configuring-osgi"
      }
    ]
  },
  {
    "title": "An AEM developer wants to display a title using HTL, but only if the title exists. The developer may later extend the logic to display elements based on the existence of child pages or properties. Which attribute should be used to fill in the blank in this code example? <h1 ___________ =\"${properties.jcr:title}\"> ${properties.jcr:title} </h1>",
    "answers": [
      {
        "text": "data-sly-call",
        "response": false
      },
      {
        "text": "data-sly-use",
        "response": false
      },
      {
        "text": "data-sly-test",
        "response": true
      },
      {
        "text": "data-sly-if-exists",
        "response": false
      }
    ],
    "explanation": "✅ data-sly-test is used in HTL when you want to conditionally render an HTML element based on an expression's truthiness. In this case, it checks if properties.jcr:title exists before rendering the <h1> element. ❌ data-sly-call is for calling templates, not conditional rendering. ❌ data-sly-if-exists is not a valid HTL attribute — it's an invalid syntax (there's no data-sly-if-exists directive). ❌ data-sly-use is for injecting models, Java classes, or JavaScript logic, not for conditional rendering.",
    "resources": [
      {
        "text": "Adobe Official Documentation – HTL Block Statements",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-htl/content/getting-started"
      }
    ]
  },
  {
    "title": "An OSGi configuration was added to a run mode–specific folder called config.author.staging in an AEM as a Cloud Service instance. However, the application fails to read the configuration. What is the most likely cause of the issue?",
    "answers": [
      {
        "text": "OSGi configuration runmodes cannot be installed automatically on AEM as a Cloud Service; they must be installed manually using Package Manager.",
        "response": false
      },
      {
        "text": "AEM as a Cloud Service does not support OSGi configuration runmodes.",
        "response": false
      },
      {
        "text": "Only service-specific OSGi configuration runmodes like config.author or config.publish are supported in AEM as a Cloud Service.",
        "response": false
      },
      {
        "text": "The custom OSGi configuration runmode used (i.e., config.author.staging) is not supported in AEM as a Cloud Service.",
        "response": true
      }
    ],
    "explanation": "✅ In AEM as a Cloud Service, only standard runmodes like config.author, config.publish, and config are supported. Custom sub-runmodes (like config.author.staging, config.publish.qa, etc.) are NOT supported. If a developer tries to define configurations under a custom folder like config.author.staging, AEM Cloud will not recognize or apply these configurations. ❌ OSGi configurations do deploy automatically via Cloud Manager — no manual upload with Package Manager is needed. ❌ Runmodes are supported — but only the official ones, not custom ones.",
    "resources": [
      {
        "text": "Adobe Official Documentation – Configuring OSGi for AEM as a Cloud Service",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/deploying/configuring-osgi"
      },
      {
        "text": "Adobe Official Documentation – AEM as a Cloud Service Introduction",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/overview/introduction"
      }
    ]
  },
  {
    "title": "In Dispatcher, if source and brand are added in the ignoreUrlParams section, which of the following URLs will be cached? /ignoreUrlParams { /glob '*' /type 'deny' /glob 'source' /type 'allow' /glob 'brand' /type 'allow' }",
    "answers": [
      {
        "text": "url?source=value&brand=value2",
        "response": true
      },
      {
        "text": "url?source=value&param=value3",
        "response": false
      },
      {
        "text": "url?sourcefile=value",
        "response": false
      }
    ],
    "explanation": "Dispatcher ignoreUrlParams controls which query parameters are ignored when caching. In the configuration: All parameters are denied by default (/glob '*' /type 'deny'). Only source and brand are allowed. When Dispatcher evaluates the cache key: If a URL only contains allowed parameters (source, brand), it can be cached. In real behavior: url?sourcefile=value — Not Cacheable. url?source=value&param=value3 — Not cacheable. url?source=value&brand=value2 — Cacheable based only on source and brand.",
    "resources": [
      {
        "text": "Adobe Official Documentation – Dispatcher Ignoring URL Parameters",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-dispatcher/using/configuring/dispatcher-configuration#ignoring-url-parameters"
      }
    ]
  },
  {
    "title": "A developer has a requirement to create a custom component that should retain the full functionality of a Core Component, but needs to remove a specific tab from it. Which property can be used to achieve this?",
    "answers": [
      {
        "text": "sling:OrderBefore",
        "response": false
      },
      {
        "text": "sling:hideTab",
        "response": false
      },
      {
        "text": "sling:hideResource",
        "response": true
      }
    ],
    "explanation": "sling:hideResource is the correct property used to hide a specific child resource (like a tab) when extending or overlaying a Core Component. It effectively removes or hides elements from dialogs, edit configurations, or similar structures without completely redefining the component. ❌ sling:hideTab does not exist as a valid JCR property. ❌ sling:OrderBefore controls the ordering of child nodes — it does not hide anything. Using sling:hideResource = true is Adobe's recommended best practice when extending Core Components and wanting to customize or simplify dialogs or configurations.",
    "resources": [
      {
        "text": "Adobe Official Documentation – AEM Project Archetype",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-core-components/using/developing/archetype/overview"
      }
    ]
  },
  {
    "title": "In Dispatcher configuration, what happens if no /filter section is defined?",
    "answers": [
      {
        "text": "All requests are allowed by default.",
        "response": true
      },
      {
        "text": "Only requests from trusted IPs are allowed.",
        "response": false
      },
      {
        "text": "All requests are denied by default.",
        "response": false
      },
      {
        "text": "Only GET requests are allowed.",
        "response": false
      }
    ],
    "explanation": "In Dispatcher, the /filter section defines which HTTP requests are allowed to pass through to the AEM instance. ✅ If no /filter section is defined, Dispatcher does not block anything — all incoming HTTP requests are allowed by default. ❌ Requests are not denied by default — no security layer is applied if the filter is missing. ❌ Dispatcher does not automatically limit access to only GET requests — it allows all methods if filters are not defined. ❌ Trusted IP restrictions must be configured manually using additional rules; they are not enforced automatically.",
    "resources": [
      {
        "text": "Adobe Official Documentation – Dispatcher Configuration",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-dispatcher/using/configuring/dispatcher-configuration"
      }
    ]
  },
  {
    "title": "When a developer needs to overwrite OSGi configurations in an AEM project, where should the configuration files be placed within the codebase?",
    "answers": [
      {
        "text": "core",
        "response": false
      },
      {
        "text": "ui.apps",
        "response": true
      },
      {
        "text": "ui.content",
        "response": false
      }
    ],
    "explanation": "OSGi configurations (such as .config or .cfg.json files) must be deployed inside the ui.apps module under the correct path (/apps/<your-project>/config or /apps/<your-project>/config.author, etc.). core is for Java code (OSGi bundles) — not for deploying configuration nodes. ui.content is for content structures (pages, templates, etc.) — not OSGi configs.",
    "resources": [
      {
        "text": "Adobe Official Documentation – AEM Project Content Package Structure",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/developing/aem-project-content-package-structure"
      },
      {
        "text": "Adobe Official Documentation – Configuring OSGi",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/deploying/configuring/configuring-osgi"
      }
    ]
  },
  {
    "title": "An AEM Developer is setting up a new AEM Project for a custom SPA that will utilize the SPA Editor. Which command should the developer use?",
    "answers": [
      {
        "text": "mvn archetype:generate -DarchetypeGroupId=com.adobe.granite.archetypes -DarchetypeArtifactId=aem-project-archetype -DarchetypeVersion=27 -DfrontendModule=core",
        "response": false
      },
      {
        "text": "mvn archetype:generate -DarchetypeGroupId=com.adobe.granite.archetypes -DarchetypeArtifactId=aem-project-archetype -DarchetypeVersion=27 -DfrontendModule=react",
        "response": true
      },
      {
        "text": "mvn archetype:generate -DarchetypeGroupId=com.adobe.granite.archetypes -DarchetypeArtifactId=aem-project-archetype -DarchetypeVersion=27 -DfrontendModule=general",
        "response": false
      }
    ],
    "explanation": "✅ When setting up an AEM SPA project (React or Angular) with SPA Editor integration, you must generate the project using the AEM Project Archetype with the appropriate frontendModule. ✅ frontendModule=react will scaffold the correct structure for React SPA inside the AEM project. ❌ frontendModule=general sets up a basic non-SPA frontend structure. ❌ frontendModule=core sets up backend Java core code, not the SPA frontend structure.",
    "resources": [
      {
        "text": "Adobe Official Documentation – AEM Project Archetype",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-core-components/using/developing/archetype/overview"
      },
      {
        "text": "Adobe Official Documentation – SPA Editor Overview",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/developing/spas/spa-overview"
      }
    ]
  },
  {
    "title": "Which tool allows assets to be shared across multiple AEM instances as read-only local assets?",
    "answers": [
      {
        "text": "Package Manager",
        "response": false
      },
      {
        "text": "Related Assets",
        "response": false
      },
      {
        "text": "Connected Assets",
        "response": true
      },
      {
        "text": "Asset Link Share",
        "response": false
      }
    ],
    "explanation": "✅ Connected Assets allows assets stored in a central AEM Assets instance to be accessed as read-only by multiple other AEM Sites instances without duplicating the assets. It enables on-demand retrieval and use of assets across multiple AEM environments — perfect for distributed content management. ❌ Asset Link Share is not a tool in AEM; it sounds plausible but does not exist. ❌ Package Manager is used for moving packages (content, code) between environments — not for real-time asset sharing. ❌ Related Assets are individual asset relations (like linked thumbnails) — they do not manage asset distribution across instances.",
    "resources": [
      {
        "text": "Adobe Official Documentation – Use Connected Assets",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/assets/admin/use-assets-across-connected-assets-instances"
      }
    ]
  },
  {
    "title": "What is the file store used for Networking File Storage (NFS) in an AEM deployment?",
    "answers": [
      {
        "text": "S3 Data Storage",
        "response": false
      },
      {
        "text": "File Data Store",
        "response": true
      },
      {
        "text": "Content Repository",
        "response": false
      }
    ],
    "explanation": "File Data Store is used when you want to store large binaries (like assets) in a file system, and it supports Network File Systems (NFS) setups. S3 Data Store is used when integrating with Amazon S3 buckets, not for traditional NFS storage. Content Repository (JCR) stores structured content, not raw file binaries — it's not a file store.",
    "resources": [
      {
        "text": "Adobe Official Documentation – File Data Store",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/deploying/deploying/data-store-config#file-data-store"
      }
    ]
  },
  {
    "title": "A developer needs to render a list of page links, ensuring that any selectors are removed from each page URL during iteration in HTL. What are the correct ways to remove selectors inside the loop? (Choose two.)",
    "answers": [
      {
        "text": "${page.path @ selectors=''} inside the loop",
        "response": true
      },
      {
        "text": "${page.path @ removeSelectors={\"preview\",\"details\"}} inside the loop",
        "response": true
      },
      {
        "text": "${page.path @ remove='preview,details'} inside the loop",
        "response": false
      },
      {
        "text": "${page.path @ noSelectors=true} inside the loop",
        "response": false
      }
    ],
    "explanation": "✅ ${page.path @ selectors=''} clears all selectors — clean URL for every page. ✅ ${page.path @ removeSelectors={\"preview\",\"details\"}} removes only the listed selectors from the URL. ❌ ${page.path @ remove='preview,details'} — invalid syntax; no remove directive. ❌ ${page.path @ noSelectors=true} — invalid; no such attribute noSelectors exists in HTL expressions.",
    "resources": []
  },
  {
    "title": "An AEM application needs to implement multi-tenancy by binding multiple configurations according to Adobe-recommended best practices. Which of the following code approaches is recommended?",
    "answers": [
      {
        "text": "@ObjectClassDefinition(name = 'My configuration')",
        "response": false
      },
      {
        "text": "@Component(service = ConfigurationFactory.class)",
        "response": false
      },
      {
        "text": "@Component(label = 'My configuration', metatype = true, factory = true)",
        "response": false
      },
      {
        "text": "@Component(service = ConfigurationFactory.class) @Designate(ocd = ConfigurationFactoryImpl.Config.class, factory = true)",
        "response": true
      }
    ],
    "explanation": "In AEM (following OSGi R6 best practices), @Component + @Designate(factory = true) are the correct way to create multi-configuration factories. This structure allows multiple tenant-specific configurations dynamically without rewriting or duplicating code. ❌ Felix SCR annotations (org.apache.felix.scr.annotations.*) are deprecated — Adobe recommends OSGi R6 annotations. ❌ @ObjectClassDefinition alone defines only the config metadata but does not bind it to a component. ❌ Incorrect import from org.osgi.service.metatype.annotations.Component — that's a wrong use (should be org.osgi.service.component.annotations.Component).",
    "resources": [
      {
        "text": "Adobe Official Documentation – Configuring OSGi",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/deploying/configuring/configuring-osgi"
      }
    ]
  },
  {
    "title": "A developer needs to use AEM Core Components in production without the need to manually download and install the Core Components package. Which AEM version provides this capability?",
    "answers": [
      {
        "text": "Adobe Managed Services",
        "response": false
      },
      {
        "text": "AEM as a Cloud Service",
        "response": true
      },
      {
        "text": "Adobe Services Cloud",
        "response": false
      }
    ],
    "explanation": "AEM as a Cloud Service → Core Components are pre-installed and auto-updated. No manual installation needed. Adobe Services Cloud → This term is too broad (includes things like Adobe Analytics, Target, etc.) — not a specific AEM distribution. Adobe Managed Services (AMS) → Just hosting traditional AEM (like 6.5 or older) — you still manually install Core Components there.",
    "resources": [
      {
        "text": "Adobe Official Documentation – AEM as a Cloud Service",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/overview/introduction"
      },
      {
        "text": "Adobe Official Documentation – AEM Project Archetype",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-core-components/using/developing/archetype/overview"
      }
    ]
  },
  {
    "title": "An AEM application requires LDAP Service integration to synchronize users and groups. Which two OSGi configurations are required for LDAP integration in AEM? (Choose two)",
    "answers": [
      {
        "text": "Apache Jackrabbit Oak LDAP Identity Provider",
        "response": true
      },
      {
        "text": "Apache Jackrabbit Oak Default Sync Handler",
        "response": true
      },
      {
        "text": "Apache Sling LDAP Sync Handler",
        "response": false
      },
      {
        "text": "Apache Sling Authentication Service",
        "response": false
      }
    ],
    "explanation": "✅ Apache Jackrabbit Oak LDAP Identity Provider is responsible for connecting to the LDAP server and authenticating users based on external identities. ✅ Apache Jackrabbit Oak Default Sync Handler is responsible for synchronizing users and groups from the LDAP directory into the local AEM repository (JCR). ❌ Apache Sling Authentication Service handles general authentication for AEM requests, but not LDAP-specific identity and synchronization. ❌ Apache Sling LDAP Sync Handler — there is no such official service in AEM; it's an invalid option.",
    "resources": [
      {
        "text": "Adobe Official Documentation – Configuring LDAP with AEM",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/security/ldap-config"
      }
    ]
  },
  {
    "title": "A developer wants to change the log level for a custom API in AEM. Which OSGi configuration should the developer modify?",
    "answers": [
      {
        "text": "Apache Sling Logging Configuration",
        "response": true
      },
      {
        "text": "Apache Sling Logging Writer Configuration",
        "response": false
      },
      {
        "text": "Apache Sling Log Tracker Service",
        "response": false
      },
      {
        "text": "Adobe Granite Log Analysis Service",
        "response": false
      }
    ],
    "explanation": "✅ Apache Sling Logging Configuration is the correct service to use when you want to: Define custom loggers for specific packages or classes. Set log levels (e.g., DEBUG, INFO, WARN, ERROR) for your custom Java APIs. ❌ Adobe Granite Log Analysis Service is used for analyzing logs, not for configuring live logging. ❌ Apache Sling Log Tracker Service helps in monitoring logging but does not configure it. ❌ Apache Sling Logging Writer Configuration is for defining where and how logs are written (e.g., file location), not what log level to apply.",
    "resources": [
      {
        "text": "Adobe Official Documentation – Configuring Logging in AEM",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/deploying/configuring/configure-logging"
      }
    ]
  },
  {
    "title": "A developer needs to create a new Oak index that supports searching across multiple properties efficiently. The index should update asynchronously without blocking write operations. Which type of index should the developer configure?",
    "answers": [
      {
        "text": "Lucene Index",
        "response": true
      },
      {
        "text": "Property Index",
        "response": false
      },
      {
        "text": "Content Fragment Index",
        "response": false
      },
      {
        "text": "Ordered Index",
        "response": false
      }
    ],
    "explanation": "✅ Lucene Index is the correct type when you need: Support for multiple properties in a single index. Asynchronous updates (by setting async=['async'] in the index definition). Full-text search or complex queries. ❌ Property Index is only for single property fast lookup — not multi-property search. ❌ Ordered Index is used for range queries (e.g., date ranges) — not general full-text or multi-field searching. ❌ Content Fragment Index is not a standard Oak index — it's irrelevant here.",
    "resources": [
      {
        "text": "Adobe Official Documentation – Oak Queries and Indexing",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/deploying/deploying/queries-and-indexing"
      },
      {
        "text": "Adobe Official Documentation – Best Practices for Queries and Indexing",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/deploying/practices/best-practices-for-queries-and-indexing"
      }
    ]
  },
  {
    "title": "Which two configurations will be applied when an AEM instance is started with the runmodes author, dev, and emea? (Choose two.)",
    "answers": [
      {
        "text": "config.author",
        "response": true
      },
      {
        "text": "config.author.dev.emea.ldap",
        "response": false
      },
      {
        "text": "config.author.emea",
        "response": true
      }
    ],
    "explanation": "✅ config.author is applied because the instance is running in the author runmode. ✅ config.author.emea is applied because both author and emea runmodes are active, so configuration matching both will apply. ❌ config.author.dev.emea.ldap is too specific — it requires all four runmodes (author, dev, emea, and ldap) to be active. Since ldap is not active in this scenario, this configuration will not be applied.",
    "resources": [
      {
        "text": "Adobe Official Documentation – Configuring Run Modes in AEM",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/deploying/configuring/configure-runmodes"
      },
      {
        "text": "Adobe Official Documentation – Configuring OSGi",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/deploying/configuring/configuring-osgi"
      }
    ]
  },
  {
    "title": "Given the query: SELECT * FROM [nt:base] AS s WHERE s.status = 'some value'. Which two properties should be configured in the index? (Choose two.)",
    "answers": [
      {
        "text": "Aggregates",
        "response": false
      },
      {
        "text": "Status node with propertyIndex value as false",
        "response": false
      },
      {
        "text": "Index Rule",
        "response": true
      },
      {
        "text": "Status node with propertyIndex value as true",
        "response": true
      }
    ],
    "explanation": "To optimize a query filtering on a specific property (like status), you need to configure an index rule that includes a property definition for status. The property definition for status must have propertyIndex: true to ensure efficient lookups. Aggregates are used for structured content like pages, not for simple property lookups like this. Setting propertyIndex: false would not index the property and would force traversal — a performance disaster.",
    "resources": [
      {
        "text": "Adobe Official Documentation – Oak Indexing Best Practices",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/deploying/practices/best-practices-for-queries-and-indexing"
      },
      {
        "text": "Adobe Official Documentation – Oak Queries and Indexing",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/deploying/deploying/queries-and-indexing"
      }
    ]
  },
  {
    "title": "While working with Editable Templates, an author reports that the changes they make are being lost periodically. What should the AEM Developer fix to prevent losing the author's updates?",
    "answers": [
      {
        "text": "Set mode to be 'merge' in the filter.xml",
        "response": true
      },
      {
        "text": "Set mode to be 'update' in the filter.xml",
        "response": false
      },
      {
        "text": "Move the affected editable template to /etc/templates",
        "response": false
      },
      {
        "text": "Move the affected editable template to /apps/templates",
        "response": false
      }
    ],
    "explanation": "In AEM, Editable Templates are stored under /conf, and filter.xml controls how content is deployed from packages. Setting the mode to 'merge' in filter.xml ensures that existing content (such as author changes to editable templates) is preserved during package deployments. ❌ update mode can still override existing nodes and their children in some cases — not safe for editable templates. ❌ Moving templates to /etc/templates or /apps/templates is wrong because Editable Templates must live under /conf. ❌ /etc/templates is used for static templates (classic UI) — not Editable Templates.",
    "resources": [
      {
        "text": "Adobe Official Documentation – Editable Templates",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/developing/platform/templates/page-templates-editable"
      },
      {
        "text": "Adobe Official Documentation – Template Editor",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-learn/sites/page-authoring/template-editor-feature-video-use"
      }
    ]
  },
  {
    "title": "A client has requested an HTML version of the test coverage report for the AEM project. Which Maven plugin should the AEM developer use to generate the test coverage report using the latest AEM archetype?",
    "answers": [
      {
        "text": "maven-pmd-plugin",
        "response": false
      },
      {
        "text": "maven-surefire-plugin",
        "response": true
      },
      {
        "text": "selenium-maven-plugin",
        "response": false
      }
    ],
    "explanation": "✅ The maven-surefire-plugin is responsible for executing unit tests and producing test reports (including HTML test results). ❌ selenium-maven-plugin is used for running Selenium tests — it does not generate Maven project test coverage reports. ❌ maven-pmd-plugin is used for code analysis (static code quality checks) — not for unit test execution or reporting.",
    "resources": [
      {
        "text": "Adobe Official Documentation – AEM Project Archetype",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-core-components/using/developing/archetype/overview"
      }
    ]
  },
  {
    "title": "What is the correct packageType for mutable code packages in a Maven project for AEM?",
    "answers": [
      {
        "text": "<packageType>container</packageType>",
        "response": false
      },
      {
        "text": "<packageType>application</packageType>",
        "response": false
      },
      {
        "text": "<packageType>content</packageType>",
        "response": true
      }
    ],
    "explanation": "✅ content is the correct packageType for mutable packages — typically holding content like authored pages, assets, configurations that change at runtime. ❌ application is used for immutable code (e.g., /apps, /libs) — not mutable content. ❌ container is used to bundle multiple packages together — not individual content or application packages directly.",
    "resources": [
      {
        "text": "Adobe Official Documentation – AEM as a Cloud Service Terminology",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/overview/terminology#Terminology"
      },
      {
        "text": "Adobe Official Documentation – AEM Project Content Package Structure",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/developing/aem-project-content-package-structure"
      }
    ]
  },
  {
    "title": "A developer is starting an AEM instance every time in debug mode by manually providing JVM parameters in the console. The developer now needs to automate this process to avoid adding JVM parameters manually at every start. How should the developer achieve this?",
    "answers": [
      {
        "text": "By adding JVM parameters to the [runMode]/crx-quickstart/conf/quickstart.properties",
        "response": false
      },
      {
        "text": "By adding the OSGi Configuration AEM-start=true",
        "response": false
      },
      {
        "text": "By adding JVM parameters to the start script",
        "response": true
      }
    ],
    "explanation": "✅ Adding JVM parameters to the AEM start script (such as start.bat or start.sh) ensures that debug mode or any other custom JVM options are automatically applied every time the AEM server starts. ❌ OSGi Configuration like AEM-start=true does not exist — OSGi configurations are for service settings, not JVM startup options. ❌ quickstart.properties is used for repository-level settings (like runmodes, repository options) but cannot define JVM parameters.",
    "resources": [
      {
        "text": "Adobe Official Documentation – Starting and Stopping AEM",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/deploying/deploying/command-line-start-and-stop"
      }
    ]
  },
  {
    "title": "An author wants to define a Blueprint configuration to identify an existing website that will be used as the source for other pages. Which two rules must the content author follow? (Choose two)",
    "answers": [
      {
        "text": "The website should have a single page as root",
        "response": true
      },
      {
        "text": "The root of each language has at least two child pages",
        "response": false
      },
      {
        "text": "Immediate child pages of the root are language branches of the website",
        "response": true
      },
      {
        "text": "Each language page must have a country child page",
        "response": false
      }
    ],
    "explanation": "When setting up a Blueprint in AEM for Multi-Site Manager (MSM), the content structure must follow specific rules: ✅ The website must have a single root page — this ensures clean rollout and inheritance setup. ✅ The immediate child pages of the root should represent language branches (e.g., /en, /fr, /de) — this allows MSM to manage localized versions easily. ❌ Having a country child page under each language page is not a strict requirement. ❌ Requiring two child pages under each language is not necessary for a valid Blueprint configuration.",
    "resources": [
      {
        "text": "Adobe Official Documentation – Multi Site Manager Feature Video",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-learn/sites/translation/multi-site-manager-feature-video-use"
      },
      {
        "text": "Adobe Official Documentation – Live Copy and Blueprint",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-learn/sites/multi-site-management/live-copy-and-blueprint"
      }
    ]
  },
  {
    "title": "Where should global properties for an AEM Maven project be defined?",
    "answers": [
      {
        "text": "<properties></properties> in the core module pom.xml",
        "response": false
      },
      {
        "text": "<properties></properties> in each individual module pom.xml",
        "response": false
      },
      {
        "text": "<properties></properties> in the parent pom.xml",
        "response": true
      }
    ],
    "explanation": "Global properties such as dependency versions, plugin versions, Java version, and common configurations must be placed in the parent pom.xml. This ensures that all modules inherit the same values and maintain consistency across the project. ❌ Placing properties inside the core module or individual module POMs leads to duplication, errors, and management difficulties — it breaks centralized management. AEM Maven projects follow standard multi-module Maven practices, where the parent POM controls global settings.",
    "resources": [
      {
        "text": "Adobe Official Documentation – AEM Project Archetype",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-core-components/using/developing/archetype/overview"
      }
    ]
  },
  {
    "title": "A developer is working on AEM as a Cloud Service. What is the Golden Master in this setup?",
    "answers": [
      {
        "text": "Content Repository",
        "response": false
      },
      {
        "text": "Cloud Manager with GitHub Repo",
        "response": false
      },
      {
        "text": "Publish Node",
        "response": true
      },
      {
        "text": "Author Node",
        "response": false
      }
    ],
    "explanation": "In AEM as a Cloud Service, the Golden Master refers to the publish node (or publish tier) that serves as the primary, authoritative source of public-facing content. It acts as the baseline node that is cloned/scaled automatically to handle traffic across different geographies and auto-scaling scenarios. Content Repository refers to the general JCR content store — not the Golden Master specifically. Cloud Manager with GitHub Repo manages the deployment pipelines — not the runtime architecture (Golden Master). Author Node - The Author Node in AEM as a Cloud Service is where content authors and developers work on creating and editing content before it is published to the live site. While crucial for content creation and management, it is not typically considered the Golden Master in this setup.",
    "resources": [
      {
        "text": "Adobe Official Documentation – AEM as a Cloud Service Terminology",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/overview/terminology#Terminology"
      }
    ]
  },
  {
    "title": "Which of the following is included in the Service Pack release Notes? (Choose two)",
    "answers": [
      {
        "text": "Jar file download link",
        "response": false
      },
      {
        "text": "Maven Archetype Setup Guide",
        "response": false
      },
      {
        "text": "Deprecated features",
        "response": true
      },
      {
        "text": "Known Issues",
        "response": true
      }
    ],
    "explanation": "✅ Known Issues are always listed in Service Pack release notes to inform developers and administrators about current unresolved problems or limitations. ✅ Deprecated Features are included to notify which features will be removed or are no longer recommended for use. ❌ Jar file download links are not included in Service Pack release notes — binaries are accessed separately (via Adobe Software Distribution portal or Cloud Manager, not embedded in the release notes). ❌ Maven Archetype Setup Guide relates to project setup, not service pack updates.",
    "resources": [
      {
        "text": "Adobe Official Documentation – AEM 6.5 Service Pack Release Notes",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/release-notes/release-notes"
      }
    ]
  },
  {
    "title": "An AEM server is overloaded with too many concurrently running workflows. The developer decides to reduce the number of concurrent workflows. What should be configured to control and reduce the number of concurrent workflows?",
    "answers": [
      {
        "text": "Maximum parallel jobs in OSGi console",
        "response": true
      },
      {
        "text": "The number of threads in the Scheduler",
        "response": false
      },
      {
        "text": "The number of threads in Apache Felix Jetty HTTP Service",
        "response": false
      },
      {
        "text": "Launchers for each workflow",
        "response": false
      }
    ],
    "explanation": "✅ Maximum parallel jobs in the OSGi configuration (specifically under Apache Sling Job Manager or Workflow Engine Settings) control how many workflows can run in parallel. By reducing this number, you limit concurrent workflows and prevent server overload. ❌ Apache Felix Jetty HTTP Service manages HTTP connections and web server threads, not workflow concurrency. ❌ Workflow launchers trigger workflows based on content changes but do not manage concurrency. ❌ Scheduler threads handle cron or scheduled jobs, not workflow executions.",
    "resources": [
      {
        "text": "Adobe Official Documentation – Workflow Best Practices",
        "url": "https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/developing/extending-aem/extending-workflows/workflows-best-practices"
      }
    ]
  },
  {
    "title": "As ABC Company develops an application in AEMaaCS, it aims to enhance security and flexibility by leveraging environment variables. How can it benefit and positively impact the development process? (Choose 2 options)",
    "answers": [
      {
        "text": "By enabling different configurations in different environments, avoiding costly mistakes",
        "response": true
      },
      {
        "text": "By changing the code when updating environment variables",
        "response": false
      },
      {
        "text": "By improving the security of sensitive information stored in the code",
        "response": true
      },
      {
        "text": "By streamlining the deployment process for environment variable updates",
        "response": false
      }
    ],
    "explanation": "✅ By enabling different configurations in different environments, avoiding costly mistakes: Environment variables allow you to set up different configurations for each environment (development, staging, production) without modifying the code. This minimizes the risk of accidentally using production resources during development, preventing costly errors. ✅ By improving the security of sensitive information stored in the code: Environment variables help you keep secrets (like database passwords, API keys, etc.) out of the codebase. Instead of hardcoding them into files (which could accidentally be committed to Git), they are stored securely at the infrastructure level, enhancing application security. ❌ By changing the code when updating environment variables: This is incorrect. The whole purpose of environment variables is to separate configuration from code. You should not need to modify or redeploy the application's source code when updating environment-specific values. ❌ By streamlining the deployment process for environment variable updates: This is not completely correct for AEMaaCS. Although environment variables are easier to manage than hardcoded configs, most changes to environment variables still require redeployments or environment rebuilds in Adobe's Cloud Manager. It's not fully dynamic.",
    "resources": [
      "AEM as a Cloud Service - Using Environment Variables"
    ]
  },
  {
    "title": "When creating a template in AEM, what is the primary purpose of specifying a template type?",
    "answers": [
      {
        "text": "To define the layout and visual design of the template",
        "response": false
      },
      {
        "text": "To provide a blueprint for the template's structure and initial content",
        "response": true
      },
      {
        "text": "To determine the URL and navigation structure of the template",
        "response": false
      },
      {
        "text": "To set the font styles and colors for the template",
        "response": false
      }
    ],
    "explanation": "✅ Providing a blueprint for the template's structure and initial content: The template type defines the structure, editable areas, and initial content of a template. ❌ Defining the layout and visual design of the template: Layout and design are handled by components and styles, not by the template type. ❌ Determining the URL and navigation structure of the template: URL structure is managed by the site hierarchy, not the template type. ❌ Setting font styles and colors for the template: Font styles and colors are handled through CSS and client libraries, not template types.",
    "resources": [
      "Adobe Official Documentation - Creating Editable Templates"
    ]
  },
  {
    "title": "As an AEM Developer, you are enhancing the 'HelloWorld' component to use Sling Models for handling the title and text properties. You have added a 'Title' field in the component's dialog. The title should display exactly as entered by the author, while the text property should always appear in uppercase. Which HTL modification is required to correctly bind the model's properties and achieve the expected output?",
    "answers": [
      {
        "text": "Replace properties.title with ${model.getTitle} and properties.text with ${model.text()}",
        "response": false
      },
      {
        "text": "Replace properties.title with ${model.getTitle} and properties.text with ${model.getText}",
        "response": true
      },
      {
        "text": "Replace properties.title with ${model.title} and properties.text with ${model.text}",
        "response": false
      },
      {
        "text": "Replace properties.title with ${model.getTitle()} and properties.text with ${model.getText()}",
        "response": false
      }
    ],
    "explanation": "✅ Replace properties.title with ${model.getTitle} and properties.text with ${model.getText}: Correct — in HTL, methods can be called without parentheses when they are simple getter methods (no parameters). ❌ Replace properties.title with ${model.getTitle} and properties.text with ${model.text()}: Incorrect — inconsistent usage: missing parentheses for one method, using parentheses for another. ❌ Replace properties.title with ${model.title} and properties.text with ${model.text}: Incorrect — directly accessing fields, not using getters, which is bad practice. ❌ Replace properties.title with ${model.getTitle()} and properties.text with ${model.getText()}: Incorrect — although technically valid Java syntax, HTL convention avoids parentheses when calling getter methods.",
    "resources": [
      "Adobe Official Documentation - Using Sling Models with HTL"
    ]
  },
  {
    "title": "As an AEM Content Author, you are creating a new page and organizing components using drag and drop functionality. While moving a component, you notice a visual guide on the page. What is the visual guide called, and what purpose does it serve during the given task?",
    "answers": [
      {
        "text": "Component Overlay; it displays additional information about the component, such as its properties and dependencies, while dragging.",
        "response": false
      },
      {
        "text": "Component Marker; it highlights the components that are already placed on the page for easy identification.",
        "response": false
      },
      {
        "text": "Component Placeholder; it shows the position where the component will be inserted, helping users understand the page's layout during component arrangement.",
        "response": true
      },
      {
        "text": "Component Indicator; it provides real-time feedback on the component's size and alignment during the drag and drop process.",
        "response": false
      }
    ],
    "explanation": "The correct answer is Component Placeholder. When authors drag a component in AEM's WCM Page Editor, a visual placeholder line appears on the page to indicate where the component will land once dropped. This helps: ✅ Ensure precise placement within the layout container or other components, ✅ Improve user experience during complex page compositions, ✅ Maintain visual consistency while rearranging nested or responsive components. ❌ Component Overlay refers to the UI shown when hovering/selecting a component — includes toolbar actions like edit, configure, delete. ❌ Component Marker is not a standard AEM term in this context. ❌ Component Indicator is not an official term and does not represent any specific AEM drag-and-drop feature.",
    "resources": [
      "Adobe Official Documentation - Authoring Pages",
      "Adobe Official Documentation - Editable Templates and Page Authoring"
    ]
  },
  {
    "title": "Which of the following are the categories of index names? Each correct answer represents a complete solution. Choose all that apply.",
    "answers": [
      {
        "text": "Project-specific indexes",
        "response": false
      },
      {
        "text": "Out-of-the-box indexes",
        "response": true
      },
      {
        "text": "Fully custom indexes",
        "response": true
      }
    ],
    "explanation": "❌ Project-specific indexes: Incorrect — there is no formal category called 'project-specific indexes' in AEM terminology. ✅ Out-of-the-box indexes: Correct — indexes provided by AEM by default for commonly used queries. ✅ Fully custom indexes: Correct — completely new indexes created for project-specific or optimization needs.",
    "resources": [
      "Adobe Official Documentation - Oak Indexing Best Practices"
    ]
  },
  {
    "title": "In the context of the AEM SPA Editor, what is the primary role of Sling Models?",
    "answers": [
      {
        "text": "They enable the mapping of data from the JCR to Java variables.",
        "response": false
      },
      {
        "text": "They are Java objects annotated to map data from the JCR to Java variables.",
        "response": true
      },
      {
        "text": "They allow component content to be accessed and used within the SPA Editor environment.",
        "response": false
      },
      {
        "text": "They encapsulate server-side business logic for AEM components.",
        "response": false
      }
    ],
    "explanation": "✅ They are Java objects annotated to map data from the JCR to Java variables: Correct — Sling Models are POJOs with annotations (@Model, @Inject) that map JCR content to Java fields. ❌ They enable the mapping of data from the JCR to Java variables: Incorrect — partially true but lacks the key detail that Sling Models are annotated Java objects. ❌ They allow component content to be accessed and used within the SPA Editor environment: Incorrect — SPA Editor uses Sling Models for content delivery but this is not their primary role. ❌ They encapsulate server-side business logic for AEM components: Incorrect — Sling Models map data; server-side business logic is usually handled in Services or Workflow classes.",
    "resources": [
      "Adobe Official Documentation - Sling Models in AEM"
    ]
  },
  {
    "title": "Company is developing new code for their website using AEM as a Cloud Service (AEMaaCS). The company wants to ensure smooth deployment of code across different environments, including dev, stage, and production. Which tool must be used to deploy code to these environments in AEMaaCS?",
    "answers": [
      {
        "text": "AEM On-Premise",
        "response": false
      },
      {
        "text": "Managed Services",
        "response": false
      },
      {
        "text": "Cloud Manager",
        "response": true
      },
      {
        "text": "Rapid Development Environment",
        "response": false
      }
    ],
    "explanation": "✅ Cloud Manager: Correct — Cloud Manager is the official Adobe tool used to build, validate, and deploy code across environments in AEM as a Cloud Service. ❌ AEM On-Premise: Incorrect — AEM On-Premise is for self-hosted solutions, not cloud-based deployment. ❌ Managed Services: Incorrect — Managed Services refers to a different hosting model, not AEMaaCS. ❌ Rapid Development Environment: Incorrect — RDEs are used for quick testing, not for full code deployment across dev, stage, and production environments.",
    "resources": [
      "Adobe Official Documentation - Cloud Manager for AEM as a Cloud Service"
    ]
  },
  {
    "title": "You are working on an AEM Project based on the AEM Project Archetype that utilizes Node.js for front-end builds. Which approach should you take to ensure compatibility between the local development system's Node.js and npm versions, and the versions specified in the Reactor pom.xml?",
    "answers": [
      {
        "text": "Install Node.js and npm globally on the local development system to match the versions specified in the Reactor pom.xml.",
        "response": false
      },
      {
        "text": "Use a separate isolated version of Node.js and npm at build time for the AEM Project to avoid interference with the local development environment.",
        "response": true
      },
      {
        "text": "Ensure that the local development system's Node.js and npm versions are always higher than the versions specified in the Reactor pom.xml.",
        "response": false
      },
      {
        "text": "Keep the local development system's Node.js and npm versions independent of the versions specified in the Reactor pom.xml to avoid potential conflicts.",
        "response": false
      }
    ],
    "explanation": "✅ Use a separate isolated version of Node.js and npm at build time for the AEM Project: Correct — the AEM Project Archetype uses frontend-maven-plugin to manage Node.js/npm versions in isolation during the Maven build process. ❌ Install Node.js and npm globally to match versions: Incorrect — global installation can cause conflicts and inconsistencies across projects. ❌ Ensure Node.js and npm are always higher than specified versions: Incorrect — higher versions may introduce breaking changes and are not a safe guarantee for compatibility. ❌ Keep Node.js and npm versions independent: Incorrect — version alignment is required for consistent builds, even if isolated.",
    "resources": [
      "Adobe Official Documentation - AEM Project Archetype",
      "Adobe Official Documentation - Frontend Maven Plugin in AEM Archetype"
    ]
  },
  {
    "title": "During SAML authentication testing using the local AEM SDK with the hostname localhost:4503, why is it essential to include null in the alloworigin list of the CORS configuration?",
    "answers": [
      {
        "text": "To allow cross-origin requests only from the specified AEM Publish host",
        "response": false
      },
      {
        "text": "To prevent unauthorized cross-origin requests from different domains",
        "response": false
      },
      {
        "text": "To restrict access to the .../saml_login endpoint to localhost:4503 during SAML testing",
        "response": false
      },
      {
        "text": "To handle cross-origin requests originating from the IDP's host/domain during testing",
        "response": true
      }
    ],
    "explanation": "✅ To handle cross-origin requests originating from the IDP's host/domain during testing: Correct — including null in the alloworigin list allows the AEM SDK to accept CORS requests from the SAML Identity Provider (IDP) during localhost-based testing. ❌ To allow cross-origin requests only from the specified AEM Publish host: Incorrect — this restricts to specific AEM hosts, not IDP hosts, and would block localhost-originated IDP responses. ❌ To prevent unauthorized cross-origin requests from different domains: Incorrect — adding null specifically allows cross-origin requests, not restricts them. ❌ To restrict access to the /saml_login endpoint to localhost:4503 during SAML testing: Incorrect — CORS configuration is not about restricting access but about enabling safe cross-origin communication.",
    "resources": [
      "Adobe Official Documentation - CORS Configuration for AEM",
      "Adobe Official Documentation - SAML Authentication with AEM"
    ]
  },
  {
    "title": "What is the key benefit of using the AEM Project Archetype for custom AEM projects?",
    "answers": [
      {
        "text": "It generates fully functional custom AEM projects with pre-built core components, eliminating the need for any further customization.",
        "response": false
      },
      {
        "text": "It provides a sample HTL component with SlingModels, enabling developers to implement logic without using core components.",
        "response": false
      },
      {
        "text": "It offers a starting point for custom projects, showcasing the proper usage of core components using the recommended proxy pattern.",
        "response": true
      },
      {
        "text": "It ensures a cleaner codebase by using the AEM Project Archetype, which allows developers to avoid integrating core components into their projects.",
        "response": false
      }
    ],
    "explanation": "✅ It offers a structured starting point for custom projects, demonstrating the recommended use of core components through the proxy component pattern. ❌ It generates fully functional custom AEM projects with pre-built core components, eliminating the need for any further customization. ❌ It provides a sample HTL component with SlingModels, enabling developers to implement logic without using core components. ❌ It ensures a cleaner codebase by avoiding the use of core components in custom projects.",
    "resources": [
      "Adobe Official Documentation – AEM Project Archetype"
    ]
  },
  {
    "title": "How can experience fragments be exposed or consumed in AEM?",
    "answers": [
      {
        "text": "By directly exposing an experience fragment variation as Plain HTML",
        "response": true
      },
      {
        "text": "By exposing an experience fragment model as JCR via AEM Content Services management",
        "response": false
      },
      {
        "text": "By using experience fragments on AEM Sites (or AEM Screens) via the AEM experience fragment component",
        "response": true
      },
      {
        "text": "By exporting experience fragments to Adobe Target as either HTML or JSON offers",
        "response": true
      }
    ],
    "explanation": "✅ Plain HTML exposure: XF variations can be exposed as simple HTML for use in headless or decoupled environments. ✅ Experience Fragment component: You can use XFs directly within AEM Sites or AEM Screens by placing them with the XF component, allowing seamless reuse across pages. ✅ Adobe Target export: Experience Fragments can be exported as HTML or JSON offers to Adobe Target for use in personalized campaigns. ❌ JCR model exposure via Content Services is not valid for XFs. While AEM Content Services is used to expose structured content (like from Content Fragments), XFs are not modeled this way and should not be exposed as raw JCR data.",
    "resources": [
      "Adobe Official Documentation – Experience Fragments Overview"
    ]
  },
  {
    "title": "In the context of a software development project utilizing core components, what are the potential consequences of including the core components again as part of the /apps directory in the build pipeline?",
    "answers": [
      {
        "text": "Including Core Components in /apps directory will enhance the project's performance and stability.",
        "response": false
      },
      {
        "text": "Warnings will be generated in the log during the build process, indicating potential issues.",
        "response": true
      },
      {
        "text": "The build pipeline will fail, causing the project to be unusable.",
        "response": true
      },
      {
        "text": "No impact; including Core Components in /apps directory is recommended for faster build times.",
        "response": false
      }
    ],
    "explanation": "❌ Including Core Components in /apps will enhance performance and stability. ✅ Log warnings will be generated during the build process, indicating overlapping or conflicting content. ✅ The build pipeline may fail, making the deployment unstable or unusable. ❌ There is no impact; including Core Components in /apps is a best practice for optimizing build time.",
    "resources": [
      "Adobe Official Documentation – Core Components",
      "Adobe Best Practices – Extending Core Components via Proxy Pattern"
    ]
  },
  {
    "title": "How does incorporating visual assets into content fragments enhance the content's visual appeal and effectiveness?",
    "answers": [
      {
        "text": "By automatically resizing and optimizing visual assets to fit the content fragment's dimensions, ensuring optimal display across all devices",
        "response": false
      },
      {
        "text": "By providing authors with direct access to the Assets browser in the page editor, simplifying the asset selection process",
        "response": true
      },
      {
        "text": "By reducing the overall page loading time as visual assets are cached within the content fragments",
        "response": false
      },
      {
        "text": "By enabling authors to apply custom animations and interactive elements to visual assets within content fragments",
        "response": false
      }
    ],
    "explanation": "✅ Providing integrated access to Adobe Assets within the content fragment editing interface. This allows authors to easily browse, select, and associate media assets without switching tools or tabs. ❌ Image optimization and resizing are handled at the component/rendering level, not inherently by the Content Fragment itself. ❌ Performance optimization like caching is handled by Dispatcher or CDN layers, not by embedding images into content fragments. ❌ Animations or interactivity are managed at the component or front-end level (e.g., via HTL/JS), and not part of native Content Fragment functionality.",
    "resources": [
      "Adobe Official Documentation – Content Fragments",
      "Adobe Official Documentation – Working with Assets in Content Fragments"
    ]
  },
  {
    "title": "What does the web tier configuration include in a Cloud Manager Full-Stack Pipeline?",
    "answers": [
      {
        "text": "Full-stack OSGi configurations",
        "response": false
      },
      {
        "text": "HTML, Java code, and CSS resources",
        "response": false
      },
      {
        "text": "HTTPD/Dispatcher configurations",
        "response": true
      },
      {
        "text": "Web HTML tier configurations",
        "response": false
      }
    ],
    "explanation": "The correct answer is HTTPD/Dispatcher configurations. In Cloud Manager's Full-Stack Pipeline, three types of code/configuration layers are deployed together: Back-End Code: Includes Java classes, OSGi bundles, and JCR content (both immutable and mutable). Front-End Code: Includes client-side libraries like JavaScript, CSS, fonts, and related resources. ✅ Web Tier Configurations: This specifically refers to Dispatcher and HTTPD configurations, which control caching, URL rewriting, security filters, and other web-tier behaviors. ❌ OSGi configurations belong to the back-end layer, not the web tier. ❌ HTML, Java, and CSS resources are part of front-end and back-end layers, not web tier configs. ❌ 'Web HTML tier configurations' is not an official or recognized term in AEM Cloud terminology.",
    "resources": [
      "Adobe Official Documentation – Cloud Manager Pipelines",
      "Adobe Official Documentation – Dispatcher Configuration"
    ]
  },
  {
    "title": "What specific settings can you manage by configuring the image component policy in Editable Templates to ensure consistent and optimized content distribution?",
    "answers": [
      {
        "text": "Enable responsive grid columns for images.",
        "response": false
      },
      {
        "text": "Define allowed components for the image container.",
        "response": false
      },
      {
        "text": "Toggle features like cropping and desktop file upload for images.",
        "response": true
      },
      {
        "text": "Reuse Rich Text Editor policies across templates for images.",
        "response": false
      }
    ],
    "explanation": "In AEM, component policies defined via Editable Templates allow authors and developers to customize features and behavior at the component level. For the Image Component, policy configuration enables you to: ✅ Toggle functional features such as: Image cropping, Smart cropping, File upload from desktop, Asset browser restrictions, Preset renditions. ❌ Responsive grid settings are controlled at the Layout Container level, not the Image component. ❌ Allowed components are configured on container components like Layout Container or Container Component, not directly on the Image component. ❌ RTE policies apply to Text Components, not the Image component.",
    "resources": [
      "Adobe Official Documentation – Editable Templates",
      "Adobe Official Documentation – Defining Component Policies"
    ]
  },
  {
    "title": "Which tool plays an integral role in the development process by providing command line access to various Adobe services, including the ability to tail logs from AEMaaCS services, manage Cloud Manager pipelines, and deploy to AEM Rapid Development Environments?",
    "answers": [
      {
        "text": "Adobe Asset Compute",
        "response": false
      },
      {
        "text": "AEM web console",
        "response": false
      },
      {
        "text": "AEM Package Manager",
        "response": false
      },
      {
        "text": "Adobe I/O CLI (aio)",
        "response": true
      }
    ],
    "explanation": "Adobe I/O CLI (aio) is a command-line interface tool that integrates with Adobe's developer ecosystem, and specifically supports AEM as a Cloud Service through plugins such as: @adobe/aio-cli-plugin-cloudmanager – Manage Cloud Manager pipelines, @adobe/aio-cli-plugin-aem-rde – Deploy code and tail logs from Rapid Development Environments, Log tailing from AEM environments (Author, Publish, Preview). ❌ Adobe Asset Compute: Used for custom asset processing workflows with Adobe I/O Runtime, not for AEM development tasks. ❌ AEM Web Console: A local UI for managing OSGi configurations—helpful for debugging, but not a deployment or log management tool. ❌ AEM Package Manager: Used for uploading/installing content packages, not suited for managing cloud pipelines or accessing logs in AEMaaCS.",
    "resources": [
      "Adobe Official Documentation – Adobe I/O CLI (aio)"
    ]
  },
  {
    "title": "During template editing in AEM, a content author wants to apply predefined design properties to a component in the Policy section of the configuration window. Which process should be used to achieve the task?",
    "answers": [
      {
        "text": "Select an existing policy from the drop-down menu in the Policy section.",
        "response": true
      },
      {
        "text": "Create a new policy from scratch and assign it to the component.",
        "response": false
      },
      {
        "text": "Copy and paste the design properties from another component.",
        "response": false
      },
      {
        "text": "Manually input the design properties using the configuration options.",
        "response": false
      }
    ],
    "explanation": "The correct answer is Select an existing policy from the drop-down menu. When working with Editable Templates in AEM, authors and template creators can apply component-specific design configurations, such as styles, behaviors, or allowed children, by assigning a policy. ✅ Selecting an existing policy allows reuse of a centralized configuration across multiple templates, maintaining consistency. ❌ Creating a new policy is possible, but not required when an appropriate policy already exists. ❌ Copy-pasting design properties is not supported and goes against best practices. ❌ Manual input of design configurations at runtime is not a capability within the Policy UI — design settings are predefined, not custom-filled ad hoc.",
    "resources": [
      "Adobe Official Documentation– Defining and Reusing Policies"
    ]
  },
  {
    "title": "In AEM, what is the primary difference between installed rollout configurations and custom rollout configurations, and why is it generally not recommended to modify installed configurations?",
    "answers": [
      {
        "text": "Custom rollout configurations are pre-defined by Adobe to meet common synchronization needs, while installed rollout configurations offer flexibility for addressing specific requirements.",
        "response": false
      },
      {
        "text": "Installed rollout configurations offer default settings for content synchronization, while custom rollout configurations provide additional functionality for Live Copies.",
        "response": false
      },
      {
        "text": "Installed rollout configurations are pre-defined by Adobe to meet common synchronization needs, while custom rollout configurations can lead to unexpected issues or conflicts with the system due to modification.",
        "response": true
      },
      {
        "text": "Installed rollout configurations are created by users to define their own rules and settings, while custom rollout configurations provide default settings for propagating content changes to Live Copies.",
        "response": false
      }
    ],
    "explanation": "The correct answer is: Installed rollout configurations are pre-defined by Adobe to meet common synchronization needs, while custom rollout configurations can lead to unexpected issues or conflicts with the system due to modification. In AEM's Multi Site Manager (MSM): ✅ Installed Rollout Configurations are shipped with AEM by Adobe. They include behaviors like: Push on Modify, Push on Activate, Standard Rollout Config. These are tested, optimized, and intended to serve common synchronization scenarios. ✅ Custom Rollout Configurations are created by users to define custom rules or triggers for syncing content between a blueprint and its live copies. Why not modify installed configurations? ⚠️ Modifying built-in rollout configs may: Introduce unexpected behaviors during rollouts, Break dependencies or internal references, Be overwritten during upgrades, causing regression issues.",
    "resources": [
      "Adobe Official Documentation – Live Copy and Rollout Configurations"
    ]
  },
  {
    "title": "You are a front-end Developer, working on AEMaaCS. You are given a task to optimize the front-end development process. Which approach should you apply to achieve this?",
    "answers": [
      {
        "text": "Implement custom JavaScript and CSS without using any web development frameworks.",
        "response": false
      },
      {
        "text": "Use a build tool like Grunt or Gulp to automate JavaScript and CSS compilation and modification.",
        "response": true
      },
      {
        "text": "Manually deliver JavaScript and CSS assets without utilizing a CDN.",
        "response": false
      },
      {
        "text": "Develop JavaScript code without using any testing frameworks or linters.",
        "response": false
      }
    ],
    "explanation": "✅ Use build automation tools like Gulp, Grunt, or Webpack to: Compile SCSS/LESS into CSS, Minify JavaScript, Lint and test during development, Organize and version client-side libraries (clientlibs). This enhances code quality, performance, and maintainability, and fits well into AEM's ClientLibs structure. ❌ Implementing custom JS/CSS without frameworks lacks structure and doesn't scale; modern development relies on frameworks and tooling. ❌ Manually delivering assets without a CDN is counterproductive for performance in global environments. ❌ Developing without testing frameworks or linters omits testing and linting, which are essential for sustainable, bug-free development.",
    "resources": [
      "Adobe Experience League – Front-End Workflow Optimization"
    ]
  },
  {
    "title": "While working with workflows in AEM, you encounter a situation where a step within the workflow has failed due to a resolved error and you need to execute the specific failed step again. Which option in the Failures console can you use to accomplish the task?",
    "answers": [
      {
        "text": "Restart Workflow",
        "response": false
      },
      {
        "text": "Retry Workflow",
        "response": false
      },
      {
        "text": "Restart Step",
        "response": false
      },
      {
        "text": "Retry Step",
        "response": true
      }
    ],
    "explanation": "✅ Retry Step: This option lets you re-execute only the failed step, preserving the current state of the workflow and avoiding the need to restart the full process. It's ideal when the failure was transient or already resolved. ❌ Retry Workflow: This would restart the entire workflow, not just the failed step, potentially redoing unnecessary actions. ❌ Restart Step: This is not a valid option in AEM's Failures Console terminology. ❌ Restart Workflow: Similar to Retry Workflow, it resets everything—less efficient for targeted error recovery.",
    "resources": [
      "Adobe Official Documentation – Monitoring and Handling Workflow Failures"
    ]
  },
  {
    "title": "You are a Web Developer working on a project on AEM. You need to organize customized templates properly and ensure adherence to best practices. Which statement correctly applies the best practice to accomplish the task?",
    "answers": [
      {
        "text": "Create a new folder within the Global folder to hold the customized templates.",
        "response": true
      },
      {
        "text": "Create a new folder outside of the Global folder to store the customized templates.",
        "response": false
      },
      {
        "text": "Create a new folder but encounters an error since only users with admin rights can create folders in AEM.",
        "response": false
      },
      {
        "text": "Use the Global folder to store her customized templates, as it is readily available in AEM.",
        "response": false
      }
    ],
    "explanation": "In Adobe Experience Manager (AEM), template organization is important for scalability and maintainability. ✅ The /conf/global folder serves as a container for shared configurations and templates. ✅ Best practice is to create a subfolder within /conf/global (e.g., /conf/global/my-project) to: Clearly separate project-specific templates, Avoid conflicts with other templates, Facilitate multi-site or multi-language configurations. ❌ Using the global folder directly leads to a flat and unstructured setup, making upgrades and maintenance harder. ❌ Creating folders outside of /conf violates AEM structure expectations and may not work with Editable Templates. ❌ Folder creation in /conf does not require admin rights if proper permissions are granted to the development role.",
    "resources": [
      "Adobe Official Documentation – Editable Templates Best Practices"
    ]
  },
  {
    "title": "Which Adobe application offers a comprehensive solution—including initial assessment, best practices, documentation, and tools—to support ABC Company throughout its migration journey to AEM as a Cloud Service?",
    "answers": [
      {
        "text": "Cloud Manager",
        "response": false
      },
      {
        "text": "Cloud Acceleration Manager",
        "response": true
      },
      {
        "text": "Cloud Migration Tool",
        "response": false
      },
      {
        "text": "Cloud Transformation Portal",
        "response": false
      }
    ],
    "explanation": "The correct answer is Cloud Acceleration Manager. Cloud Acceleration Manager (CAM) is Adobe's official toolset and guidance platform designed specifically to assist customers and partners in: ✅ Performing initial readiness assessments for AEMaaCS compatibility, ✅ Getting recommended migration strategies and best practices, ✅ Accessing tools and documentation tailored to each stage of the migration (evaluation, planning, execution), ✅ Navigating through the complexity of transitioning from AEM on-premise or AMS to Cloud Service. ❌ Cloud Manager is critical post-migration for CI/CD and pipeline management, but not a migration guide. ❌ Cloud Migration Tool is useful for moving JCR content, but it is one part of the larger migration effort. ❌ Cloud Transformation Portal is not a product Adobe offers for AEM migrations.",
    "resources": [
      "Adobe Official Documentation – Cloud Acceleration Manager"
    ]
  },
  {
    "title": "Which phase of the AEMaaCS migration journey involves assessing the current environment, planning the migration scope and timeline, and conducting thorough testing to ensure a smooth transition?",
    "answers": [
      {
        "text": "Readiness",
        "response": false
      },
      {
        "text": "Implementation",
        "response": true
      },
      {
        "text": "Go-live",
        "response": false
      },
      {
        "text": "Post Go-live",
        "response": false
      }
    ],
    "explanation": "The correct answer is Implementation. The Implementation Phase of an AEMaaCS migration covers: ✅ Migration Planning: Scope definition, resource allocation, and scheduling. ✅ Technical Evaluation: Deep dive into current AEM structure (content, custom code, integrations). ✅ Environment Setup: Configuring development and staging environments. ✅ Testing & Validation: Verifying data integrity, functionality, and performance before go-live. ❌ Readiness Phase: Focuses on compatibility checks, tool readiness, and preliminary assessments (not full implementation). ❌ Go-live Phase: This is the deployment phase—activities like DNS switch, content freeze, and production cutover. ❌ Post Go-live Phase: Includes monitoring, incident handling, and stabilization post-launch.",
    "resources": [
      "Adobe Official Documentation – AEM as a Cloud Service Migration Journey"
    ]
  },
  {
    "title": "Which AEM tiers should ABC Company configure behind the load balancer to ensure high availability, scalability, and even distribution of customer requests across active nodes?",
    "answers": [
      {
        "text": "Dispatcher tier and author tier",
        "response": false
      },
      {
        "text": "Publish tier and preview tier",
        "response": false
      },
      {
        "text": "Author tier and publish tier",
        "response": true
      },
      {
        "text": "Dispatcher tier and preview tier",
        "response": false
      }
    ],
    "explanation": "The correct answer is Author tier and publish tier. In a typical AEM architecture, particularly at enterprise scale or in AEM as a Cloud Service (AEMaaCS), a load balancer plays a critical role in distributing traffic across nodes. ✅ Publish Tier: Customer-facing traffic is routed through the Dispatcher (a caching and load balancing layer), and from there through the load balancer to multiple publish instances to ensure: High availability, Scalability under traffic spikes, Even resource distribution. ✅ Author Tier: A load balancer may also be used internally by teams working in the authoring environment to distribute load among multiple author nodes (especially in large author setups). ❌ Dispatcher + Author Tier: Dispatcher is not a tier per se—it's a reverse proxy. Customer traffic does not go directly to the author tier. ❌ Publish + Preview Tier: The preview tier is internal for validation and not typically load-balanced for public access. ❌ Dispatcher + Preview Tier: Again, preview is not for public traffic and dispatcher should only route to publish environments for end-users.",
    "resources": [
      "Adobe Official Documentation – AEM as a Cloud Service Architecture"
    ]
  },
  {
    "title": "Which type of scaling is used when a cloud-based service automatically adjusts the number of nodes per tenant to meet individual requirements while keeping default configurations unchanged?",
    "answers": [
      {
        "text": "Vertical",
        "response": false
      },
      {
        "text": "Horizontal",
        "response": true
      },
      {
        "text": "None of these",
        "response": false
      },
      {
        "text": "Diagonal",
        "response": false
      }
    ],
    "explanation": "The correct answer is Horizontal. In cloud-native platforms like AEM as a Cloud Service, horizontal scaling is used to meet performance and availability demands by: ✅ Increasing the number of nodes (e.g., publish or author instances) when traffic increases, ✅ Reducing nodes during low-demand periods to save resources. This happens per tenant, maintaining isolated configurations for each customer. ❌ Vertical Scaling: Increases resource capacity of a single node, such as upgrading to more CPU/RAM—not what's described here. ❌ Diagonal Scaling: A hybrid of horizontal and vertical—not relevant in this scenario. ❌ None of these: Incorrect because horizontal scaling is precisely what the scenario describes.",
    "resources": []
  },
  {
    "title": "how to access workflow metadata from the instance:",
    "answers": [
      {
        "text": "WorkItem.getWorkFlowData().getMetadataMap()",
        "response": false
      },
      {
        "text": "WorkItem.getWorkflow().getMetadataMap();",
        "response": false
      },
      {
        "text": "WorkItem.getWorkflow().getWorkflowData().getMetadataMap();",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "how to add data to the workflow metadata in a WorkFlow Step (so it can be used by other steps):",
    "answers": [
      {
        "text": "wfd = WorkItem.getWorkFlowData().getMetadataMap();  wfd.put('key', value);",
        "response": false
      },
      {
        "text": "wfd = WorkItem.getWorkflow().getMetadataMap(); wfd.put('key', value);",
        "response": false
      },
      {
        "text": "wfd = WorkItem.getWorkflow().getWorkflowData().getMetadataMap(); wfd.put('key', value);",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer wants to create a index with multiple properties and it needs to be updated asynchronously. ",
    "answers": [
      {
        "text": "Lucene",
        "response": true
      },
      {
        "text": "Property",
        "response": false
      },
      {
        "text": "Ordered",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "developer wants to print “Hello World” in only edit mode. What should be the HTL?",
    "answers": [
      {
        "text": "data-sly-test=${wcm.edit}",
        "response": false
      },
      {
        "text": "data-sly-test=${wcmmode.editor}",
        "response": false
      },
      {
        "text": "data-sly-test=${wcmmode.edit}",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "What is the plugin name used to clean the target folder before maven build?",
    "answers": [
      {
        "text": "mvn-clean-plugin",
        "response": false
      },
      {
        "text": "maven-clean-plugin",
        "response": true
      },
      {
        "text": "clean-plugin",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "What will be the default response of dispatcher if it is deny for some url in /filter property?",
    "answers": [
      {
        "text": "400",
        "response": false
      },
      {
        "text": "404",
        "response": true
      },
      {
        "text": "403",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "Which of the following is included in the Service Pack release Notes?(Choose two)",
    "answers": [
      {
        "text": "Deprecated features",
        "response": true
      },
      {
        "text": "Jar file download link",
        "response": false
      },
      {
        "text": "Known Issues",
        "response": true
      },
      {
        "text": "Next Release Date",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "Maven: a developer wants to develop a AEM project with a version, which maven property to use:",
    "answers": [
      {
        "text": "version",
        "response": false
      },
      {
        "text": "aemVersion",
        "response": true
      },
      {
        "text": "packageVersion",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer wants to create a project from maven archetype for an AEM as a Cloud Service instance. Which value of aemVersion should be used in the command?",
    "answers": [
      {
        "text": "cloud",
        "response": true
      },
      {
        "text": "aem-cloud",
        "response": false
      },
      {
        "text": "aem-cloud-service",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "HTL: if you want that the value of the variable titleLevel replace the element in the HTML tag, which of these expressions should you choose:",
    "answers": [
      {
        "text": "<h1 data-sly-element=\"${titleLevel}\">",
        "response": true
      },
      {
        "text": "<h1 data-sly-attribute=\"${titleLevel}\">",
        "response": false
      },
      {
        "text": "<h1 data-sly-use.element=\"xxx\">",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "Where we can define global properties for the project?",
    "answers": [
      {
        "text": "<properties></properties> in parent POM",
        "response": true
      },
      {
        "text": "<properties></properties> in core",
        "response": false
      },
      {
        "text": "<properties></properties> in all module",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "What is the interval of each release on AEM as a Cloud Service?",
    "answers": [
      {
        "text": "3 months",
        "response": false
      },
      {
        "text": "6 months",
        "response": false
      },
      {
        "text": "1 month",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer need to use AEM core components in prod without need to download and install core component. Which aem version would be use ?",
    "answers": [
      {
        "text": "AEM as Cloud Service",
        "response": true
      },
      {
        "text": "Version 6.3",
        "response": false
      },
      {
        "text": "Adobe managed services",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer wants to extend a core component so what property that developer has to use?",
    "answers": [
      {
        "text": "Sling:resourceType",
        "response": false
      },
      {
        "text": "Sling:resourceSuperType",
        "response": true
      },
      {
        "text": "jcr:title",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer wants a custom component that has functionality of core component so what component he needs to create?",
    "answers": [
      {
        "text": "Custom Component",
        "response": false
      },
      {
        "text": "Proxy Component",
        "response": true
      },
      {
        "text": "Core component",
        "response": false
      },
      {
        "text": "Changing their componentGroup",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "While exporting the Experience Fragment to json what selector should be used?",
    "answers": [
      {
        "text": "noCss",
        "response": true
      },
      {
        "text": "text",
        "response": false
      },
      {
        "text": "plain",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "Experience fragment accessed directly with URL, which selector to use:",
    "answers": [
      {
        "text": "text",
        "response": false
      },
      {
        "text": "plain",
        "response": true
      },
      {
        "text": "noCss",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "Where a developer needs to write the business logic in java?",
    "answers": [
      {
        "text": "Ui.config",
        "response": false
      },
      {
        "text": "Ui.apps",
        "response": false
      },
      {
        "text": "Core",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "What a developer must use to use jcr:property in java variable?",
    "answers": [
      {
        "text": "Crx De",
        "response": false
      },
      {
        "text": "HTL",
        "response": false
      },
      {
        "text": "Sling Model",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A Developer need to export Experience Fragment to adobe Target then what should be the format for exported exp. Frag.?",
    "answers": [
      {
        "text": "HTML",
        "response": true
      },
      {
        "text": "JSON",
        "response": false
      },
      {
        "text": "XML",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer has a requirement of custom component which needs whole core component functionality but only one tab is not required. So which property can be used for this purpose?",
    "answers": [
      {
        "text": "Sling:hideResource",
        "response": true
      },
      {
        "text": "Sling:orderBefore",
        "response": false
      },
      {
        "text": "jcr:hideProperty",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "In AEMaaCS, one needs a feature to able to explicitly clear dispatcher resources. Which method is preferred?",
    "answers": [
      {
        "text": "Create Servlet, which makes HTTP request to dispatcher.",
        "response": false
      },
      {
        "text": "Use Replication API with flush agent.",
        "response": true
      },
      {
        "text": "Enable explicit cache invalidation feature in cloud manager.",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "What should we set for debug log for SAML?",
    "answers": [
      {
        "text": "com.adobe.granite.auth.saml",
        "response": true
      },
      {
        "text": "com.adobe.sling.auth.saml",
        "response": false
      },
      {
        "text": "com.adobe.granite.debug.auth.saml",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "what to consider when creating a site that uses live copies (choose 2):",
    "answers": [
      {
        "text": "every site must have a single page root",
        "response": true
      },
      {
        "text": "the language roots must be directly under the site root",
        "response": true
      },
      {
        "text": "the page under the language page must be a country page",
        "response": false
      },
      {
        "text": "each root page must have two children",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "HTL render number with percentage: which of these snippets will render -314% if the value of obj.number is -3.14",
    "answers": [
      {
        "text": "${'#%', format=obj.number percentage = 100}",
        "response": false
      },
      {
        "text": "${'#%' @ format=obj.number}",
        "response": true
      },
      {
        "text": "${'##.##%' @ format=obj.number}",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "HTL render a url without selectors, given a url url.woo.foo.html which 2 options are valid:",
    "answers": [
      {
        "text": "${link @ selectors}",
        "response": true
      },
      {
        "text": "${link @ selectors=''},",
        "response": true
      },
      {
        "text": "${link @ removeSelectors='woo,foo'}",
        "response": false
      },
      {
        "text": "${link @ removeSelectors = ['woo','bar']}",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "What is the resource type of the OSGi configuration node in the repository?",
    "answers": [
      {
        "text": "sling:OsgiConfig",
        "response": true
      },
      {
        "text": "jcr:OsgiConfig",
        "response": false
      },
      {
        "text": "cq:OsgiConfig",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "how to stop a servlet:",
    "answers": [
      {
        "text": "osgi console -> bundles -> disable",
        "response": false
      },
      {
        "text": "osgi console -> components -> disable",
        "response": true
      },
      {
        "text": "osgi console -> configurations -> disable",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "When accessing <host>/libs/granite/operations/content/maintenance.html which task is present by default?",
    "answers": [
      {
        "text": "Daily",
        "response": true
      },
      {
        "text": "Monthly",
        "response": false
      },
      {
        "text": "Quarterly",
        "response": false
      },
      {
        "text": "Weekly",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "How is the cache refreshed (choose 2):",
    "answers": [
      {
        "text": "content updates",
        "response": true
      },
      {
        "text": "restart author",
        "response": false
      },
      {
        "text": "restart publish",
        "response": false
      },
      {
        "text": "cache autoinvalidate",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "AEMaaCS which is the <packageType> of the unmutable code module:",
    "answers": [
      {
        "text": "content",
        "response": false
      },
      {
        "text": "application",
        "response": true
      },
      {
        "text": "container",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "AEMaaCS <repository-structure> is used in which pom.xml :",
    "answers": [
      {
        "text": "ui.apps pom.xml",
        "response": true
      },
      {
        "text": "core pom.xml",
        "response": false
      },
      {
        "text": "parent pom.xml",
        "response": false
      },
      {
        "text": "app.content pom.xml",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "DevOps: AEM is started with  this long command line options is presented -agentlib:jdwp=transport=dt_socket,server=y,suspend=n,address=48003. What does it mean?",
    "answers": [
      {
        "text": "start the instance and suspend it",
        "response": false
      },
      {
        "text": "start in debug mode",
        "response": true
      },
      {
        "text": "start in publish mode",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "DevOps: a developer would like to automate the debug command-line options, should he modify:",
    "answers": [
      {
        "text": "quickstart properties",
        "response": true
      },
      {
        "text": "startup script",
        "response": false
      },
      {
        "text": "another...",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "When using NFS as filestore",
    "answers": [
      {
        "text": "CachingFileDataStore",
        "response": true
      },
      {
        "text": "S3DataStore",
        "response": false
      },
      {
        "text": "One other option",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "In the dispatcher, how to allow to cache Authentication header?",
    "answers": [
      {
        "text": "/allowAuthorized",
        "response": true
      },
      {
        "text": "/cacheAuthorized",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "dispatcher: /ignoreUrlParams { deny * , allow search, allow order} which of these urls will be cached?",
    "answers": [
      {
        "text": "url?search=x",
        "response": true
      },
      {
        "text": "url?search=x&order=x&otherParam=x",
        "response": false
      },
      {
        "text": "url?brand=x",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "content fragment Single Text Element paragraph options (choose 2)",
    "answers": [
      {
        "text": "ParagraphHeading",
        "response": false
      },
      {
        "text": "ParagraphDescription",
        "response": false
      },
      {
        "text": "ParagraphScope",
        "response": true
      },
      {
        "text": "ParagraphRange",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "How to create an Asset from a resource? (Java)",
    "answers": [
      {
        "text": "ResourceResolver.get(AssetResosolver);",
        "response": false
      },
      {
        "text": "AssetResolver.getAsset(resource);",
        "response": false
      },
      {
        "text": "Resource.adaptTo(Asset.class);",
        "response": true
      },
      {
        "text": "DamUtil.adaptToAsset(resource);",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "How to create a CONTENT fragment from java",
    "answers": [
      {
        "text": "resouce.adaptTo(Fragment);",
        "response": false
      },
      {
        "text": "FragmentTemplate.createFragment(resource);",
        "response": true
      },
      {
        "text": "Other option",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "In what format will experience(?) fragments be exported to Adobe Campaign(?)",
    "answers": [
      {
        "text": "XML",
        "response": false
      },
      {
        "text": "HTML",
        "response": false
      },
      {
        "text": "JSON",
        "response": false
      },
      {
        "text": "HTML default, JSON also an option, and JSON & HTML. JSON is also supported for headless content delivery.",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "What logs to check for response times of pages?",
    "answers": [
      {
        "text": "Audit.log",
        "response": false
      },
      {
        "text": "Stdout.log",
        "response": false
      },
      {
        "text": "response.log",
        "response": false
      },
      {
        "text": "request.log",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "When you want a workflow to run ONCE on multiple assets (without launching multiple workflows)",
    "answers": [
      {
        "text": "Multiple resource Support",
        "response": true
      },
      {
        "text": "Multiple resource Enable",
        "response": false
      },
      {
        "text": "Transient Workflow",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A workflow model was edited (in touch ui) - some steps in the model were altered. The user then ran the new workflow on some assets. However he then found that the changes he introduced into the model were not reflected in the output. What could have caused this?",
    "answers": [
      {
        "text": "He didn't have the right permissions",
        "response": false
      },
      {
        "text": "There was an error in one of the workflow steps",
        "response": false
      },
      {
        "text": "He didn't sync the model",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "Which /farm property of Dispatcher configuration defines the URLs to which Dispatcher enables access?",
    "answers": [
      {
        "text": "/cache",
        "response": false
      },
      {
        "text": "/vanity_urls ",
        "response": false
      },
      {
        "text": "/filter",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "If you want to override an OSGI Configuration, in which project would you do it? (they don't mention ui.config)",
    "answers": [
      {
        "text": "ui.apps",
        "response": true
      },
      {
        "text": "ui.content",
        "response": false
      },
      {
        "text": "core",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "With SPA, the FE noticed that there is a missing data in the HomePage, how to check if the Sling Model is providing all the expected data?",
    "answers": [
      {
        "text": "<HOMEPAGE_PATH/model.json",
        "response": true
      },
      {
        "text": "<HOMEPAGE_PATH/sling.json",
        "response": false
      },
      {
        "text": "<HOMEPAGE_PATH/sling-model.json",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A client wishes to use SAML 2.0 Authentication for project's SSO strategy. AEM comes with out-of-the-box SAML Authentication Handler, which is disabled by default. Which configuration property must be set to enable it?",
    "answers": [
      {
        "text": "SP Private Key Alias",
        "response": false
      },
      {
        "text": "UserID Attribute",
        "response": false
      },
      {
        "text": "Service Provider Entity ID ",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "An AEM developer is configuring Multi Site Management in AEM. Which best practice should the developer follow?",
    "answers": [
      {
        "text": "Moving pages in a blueprint will result in corresponding pages being moved in live copies, after rollout with standard rollout configuration",
        "response": false
      },
      {
        "text": "The Rollout rule in MSM allows rolling out of components, syncing all resources contained in the blueprint",
        "response": true
      },
      {
        "text": "Live copy in multi-site can only be created by blueprint configuration",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer wants to define a Lucene Property Index for the following query: select * from [nt:base] where [alias] = ‘/admin’    Which type of node needs to be created under oak:index node?",
    "answers": [
      {
        "text": "Oak:queryIndexDefinition",
        "response": true
      },
      {
        "text": "oak:IndexPropertyDefinition",
        "response": false
      },
      {
        "text": "Oak:LuceneIndexDefinition",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "And AEM consultant is creating website pages and wants to keep the header and footer of the website the same for all of the web pages of the website. Which approach is recommended?",
    "answers": [
      {
        "text": "Create the header and footer, and then enable the same as Experience Fragment, to use again for every page ",
        "response": true
      },
      {
        "text": "Create the header and footer for every page, while creating the same page only",
        "response": false
      },
      {
        "text": "Create the header and footer, and then enable the same as Content Fragment, to use again for every page",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer created a workflow and wants to trigger it in case there is a specific action on a node. What must the developer use to achieve this purpose?",
    "answers": [
      {
        "text": "Workflow Starter",
        "response": false
      },
      {
        "text": "Workflow Launcher",
        "response": true
      },
      {
        "text": "Workflow Listener",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer needs to enrich component dialogue with dynamic behavior. A dropdown field needs to be pre-filled with certain data given by backend sling servlet. Which two reference properties can be set (either one or both) in order for the servlet to be registered as an OSGI service. (Choose Two)",
    "answers": [
      {
        "text": "Sling.servlet.resourceTypes",
        "response": true
      },
      {
        "text": "Sling.servlet.servletName",
        "response": false
      },
      {
        "text": "Sling.servlet.paths",
        "response": true
      },
      {
        "text": "Sling.servlet.resourceSuperType",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A client has a business request to create a simple component that allows rendering of free-form HTML in order to include a simple form to the page. The development team decides to use Embed core component for this task. Which security behavior should the developer be aware of before using this component out-of-the-box?",
    "answers": [
      {
        "text": "The Embed core component has script and style support turned off by default, so if it is needed, it must be enabled in the design dialog.",
        "response": false
      },
      {
        "text": "The HTML markup connot contain any script elements, but it will alllow all other elements, as per HTML AntiSamy rule.",
        "response": false
      },
      {
        "text": "The HTML markup will be stripped of script and style elements and/or attributes, so the component will not include them. ",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "What is the AEM project archetypes “frontendModule” property that will generate an optional SPA dedicated frontend module?",
    "answers": [
      {
        "text": "spa",
        "response": false
      },
      {
        "text": "general",
        "response": false
      },
      {
        "text": "react",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "Given a model where all fields should be optional, how can we achieve this with just one annotation?",
    "answers": [
      {
        "text": "defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL",
        "response": true
      },
      {
        "text": "injectionStrategy = InjectionStrategy.OPTIONAL",
        "response": false
      },
      {
        "text": "strategy = DefaultInjectionStrategy.OPTIONAL",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer wants to test a query before implementing it in a service that runs the query and consumes the returned data. Which tool can be used for this purpose?",
    "answers": [
      {
        "text": "Query Tester",
        "response": false
      },
      {
        "text": "Query Pre-runner",
        "response": false
      },
      {
        "text": "QueryBuilder Debugger",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "An AEM consultant wants to migrate AEM to Cloud Service for a company and is beginning the Planning phase of transition. Which sequence of steps steps should be followed during this phase?",
    "answers": [
      {
        "text": "Assessing cloud service readiness > establishing KPIs > reviewing resource planning ",
        "response": false
      },
      {
        "text": "Establishing KPIs . reviewing resource planning > assessing cloud service readiness",
        "response": false
      },
      {
        "text": "Assessing cloud service readiness > reviewing resource planning > establishing KPIs",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A client wishes to prepare an existing AEM project for deployment on AEMaaCS. Which maven plugin can the development team use to locally scan the structure of content packages to see whether they are Cloud-compatible?",
    "answers": [
      {
        "text": "AEMaaCS Bundle Scan",
        "response": false
      },
      {
        "text": "SDK Build Analyzer",
        "response": true
      },
      {
        "text": "Maven Cloud Validator",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "How to inject a request parameter to a sling model from the htl (choose 2):",
    "answers": [
      {
        "text": "<data-sly-resource =\"resource @ param='value'\">",
        "response": false
      },
      {
        "text": "@inject(\"param\")",
        "response": false
      },
      {
        "text": "@requestattribute(name=\"param\")",
        "response": true
      },
      {
        "text": "@inject @source(\"request\") @named(\"param\") ....",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "workflow is transient what does it mean?",
    "answers": [
      {
        "text": "Standard workflows save runtime (history) information during their execution. ",
        "response": false
      },
      {
        "text": "You can also define a workflow model as Transient to avoid such history being persisted. This is used for performance tuning as it saves/avoids the time/resources used for persisting the information.",
        "response": true
      },
      {
        "text": "Transient workflows can be used for any workflows that: are run often, do not need the workflow history.",
        "response": true
      },
      {
        "text": "Transient workflows were introduced for loading a large number of assets, where the asset information is important, but not the workflow runtime history.",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "runmodes which configs will load, if the instance is started with run modes author, test, foo: (choose 2)",
    "answers": [
      {
        "text": "/config.author.test",
        "response": true
      },
      {
        "text": "/config.author.foo.xxx",
        "response": false
      },
      {
        "text": "/config.author",
        "response": true
      },
      {
        "text": "/config.publish.test",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "when to use MongoDB over TarMK (choose three)",
    "answers": [
      {
        "text": "More than 1000 asset activations every day",
        "response": false
      },
      {
        "text": "When need to scale vertically",
        "response": true
      },
      {
        "text": "When the processing overhead requires more than one author instance",
        "response": true
      },
      {
        "text": "When you need to restore data from backups",
        "response": false
      },
      {
        "text": "When adding more than one author instance and not in publish",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "Workflow transient defeats the purpose creates a sling job, how to fix it:",
    "answers": [
      {
        "text": "process step",
        "response": false
      },
      {
        "text": "participant step",
        "response": false
      },
      {
        "text": "goto step",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "OAK Index what would we need to optimize an index for this query: select * from nt:base where status='x' (choose 2)",
    "answers": [
      {
        "text": "add property status  indexProperty= true",
        "response": true
      },
      {
        "text": "aggregate nt:base",
        "response": false
      },
      {
        "text": "create index ntbase",
        "response": true
      },
      {
        "text": "add property status  indexProperty= false ,",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "AEMaaCS which features are not available (choose 2):",
    "answers": [
      {
        "text": "replication agents",
        "response": true
      },
      {
        "text": "dynamic media hybrid integration",
        "response": false
      },
      {
        "text": "static templates",
        "response": false
      },
      {
        "text": "DAM Update Asset Workflow",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "AEMaaCS developer is going to use the Golden Master, what is going to access:",
    "answers": [
      {
        "text": "Github repository",
        "response": false
      },
      {
        "text": "Publish Tier",
        "response": true
      },
      {
        "text": "Content Repository",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "SAML URL in which parameter of the OSGi config of the SAML Authentication handler we would put the Identity provider URL",
    "answers": [
      {
        "text": "Idp URL",
        "response": true
      },
      {
        "text": "Path",
        "response": false
      },
      {
        "text": "another option",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "SAML. In order to enable it, at least one of two properties has to be. Which are those properties (choose 2):",
    "answers": [
      {
        "text": "IDP URL",
        "response": true
      },
      {
        "text": "Service Provider ID",
        "response": true
      },
      {
        "text": "Keystore password",
        "response": false
      },
      {
        "text": "IDP Post URL",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "live copies inheritance -> what happens with paragraphs when cancelling/enabling inheritance, component marked as a container? (choose 2):",
    "answers": [
      {
        "text": "create a live copy of the selected page only (shallow live copy)",
        "response": false
      },
      {
        "text": "create a live copy that includes all descendents of the selected page (deep live copy)",
        "response": false
      },
      {
        "text": "If the component is marked as a container, the cancellation and suspend actions do not apply to its child components",
        "response": true
      },
      {
        "text": "When reverting a cancelled inheritance on a paragraph system, the order of components will not be automatically restored from the blueprint. You can manually request a synchronization if this is required.",
        "response": true
      },
      {
        "text": "If the inheritance is re-enabled, the order or the components is automatically synchronized.",
        "response": false
      },
      {
        "text": "when you suspend inheritance, the page properties and components are no longer synchronized with the source",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "What is the default log level used by AEM:",
    "answers": [
      {
        "text": "INFO",
        "response": true
      },
      {
        "text": "WARN",
        "response": false
      },
      {
        "text": "DEBUG",
        "response": false
      },
      {
        "text": "ERROR",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer needs to manage content variations across languages and regions in a multi-site setup. Which AEM feature should be used to meet this goal",
    "answers": [
      {
        "text": "Experience Fragments",
        "response": false
      },
      {
        "text": "Content Fragments",
        "response": false
      },
      {
        "text": "Language Copies",
        "response": true
      },
      {
        "text": "Live Copies",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "Where should a new configuration node be created to generate a custom log file in AEM?",
    "answers": [
      {
        "text": "/apps/<project-name>/logs",
        "response": false
      },
      {
        "text": "/apps/<project-name>/conf",
        "response": false
      },
      {
        "text": "/apps/<project-name>/config",
        "response": true
      },
      {
        "text": "/apps/<project-name>/settings",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "Wich configuration on the dispatcher allows the cache of the request with an authorization header?",
    "answers": [
      {
        "text": "/cacheAuthorized 'true'",
        "response": false
      },
      {
        "text": "/invalidate 'authorization'",
        "response": false
      },
      {
        "text": "/allowAuthorized '1'",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "What is the difference between a Factory Configuration and a Managed Service Configuration in aEM OSGi?",
    "answers": [
      {
        "text": "A Factory Configuration allows multiple instances of a service to be created, while a Managed Service Configuration is limited to a single instance",
        "response": true
      },
      {
        "text": "A Factory Configuration is used for system-level OSGi configurations, while a Managed Service Configuration is used for application-specific OSGi configurations.",
        "response": false
      },
      {
        "text": "A Factory Configuration is managed by AEM and automatically reconfigures itself based on runtime conditions, while a Managed Service Configuration is specified and managed by the administrator.",
        "response": false
      },
      {
        "text": "A Factory Configuration is used for dynamic configuration changes at runtime, while a Managed Service Configuration requires a restart of the OSGi bundle for configuration updates",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A retail website wants to give its UX team ability to create new page templates in an AEM. What needs to be done to allow UX to create new template?",
    "answers": [
      {
        "text": "UX Team is given 'Template Author' role",
        "response": true
      },
      {
        "text": "Give UX team developer access",
        "response": false
      },
      {
        "text": "UX team working with the developer team",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "In an AEM as a Cloud Service environment, a client needs to create a new feature to be able to explicitly clear a dispatcher cache of required resources.  Which of the following is the correct way to do this?",
    "answers": [
      {
        "text": "Use Replication API along with Dispatcher flush replication agent.",
        "response": true
      },
      {
        "text": "Create a servlet that makes an HTTP request to the dispatcher.",
        "response": false
      },
      {
        "text": "Enable explicit cache invalidation feature in cloud manager.",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer needs to manage custom Oak indexes. What are two ways to complete this task? (Choose two",
    "answers": [
      {
        "text": "Use CRXDE Lite to Manually create the index node under /etc/oak:indexes.",
        "response": false
      },
      {
        "text": "Directly Modify the repository.xml file: manage custom Oak indexes by editing the repository xml file on the file system",
        "response": false
      },
      {
        "text": "Create the oak:index in the CRX under /oak:index",
        "response": true
      },
      {
        "text": "Put the custom oak:index in the code repository under ui.aoos/src/main/content/jcr_root/_oak_index/.content.xml",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer is creating and managing custom Oak Indexes in AEM. Wich two best practices should be followed? (Choose two)",
    "answers": [
      {
        "text": "Use asynchronous indexing to minimize the impact on system performance during index updates",
        "response": true
      },
      {
        "text": "Configure proper access controls to ensure that only authorized users can modify or manage custom indexes",
        "response": false
      },
      {
        "text": "Limit the number of indexed properties to only those necessary for efficient query execution",
        "response": true
      },
      {
        "text": "Avoid the use of custom Oak Indexes as built-in AEM index structures are sufficient for most use cases",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer needs to use the Custom Rollout Configurations to exclude specific content from being replicated during the rollout process. How should a developer meet this goal in AEM MSM?",
    "answers": [
      {
        "text": "By configuring the Rollout Configuration replication agents to skip the specified content during the replication process",
        "response": false
      },
      {
        "text": "By creating a custom workflow to ignore the specified content during the replication workflow",
        "response": false
      },
      {
        "text": "By defining exclusion rules in the Rollout Configuration to filter out the content based on specific criteria",
        "response": true
      },
      {
        "text": "By modifying the Dispatcher configuration to prevent the replication of the excluded content",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": " \"A developer has this OSGI component: '@Component(service = Servlet.class, property = {\n&nbsp; &nbsp; &nbsp; &nbsp;ServletResolverConstants.SLING_SERVLET_PATHS + \"=/bin/healthcheck\",\n&nbsp; &nbsp; &nbsp; &nbsp;ServletResolverConstants.SLING_SERVLET_METHODS + \"=\" + HttpConstants.METHOD_GET\n})\npublic class HealthCheckServlet{\n...\n}'",
    "answers": [
      {
        "text": "Select the Bundle Resource Provider tab > Check that the OSGi component is listed > Click disable Action button",
        "response": false
      },
      {
        "text": "Select the Services tab > Check that the OSGi component is listed > Click disable Action button",
        "response": false
      },
      {
        "text": "Select the Components tab > Check that the OSGi component is listed > Click disable Action button",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer is notified of an issue on the production environment and determines it is likely related to a Java Class \"MyClass\" inside the package \"com.project.core\". The developer goes to the production environment OSGI Console and adds a custom Sling Logging entry.\n      For which logger name would the developer set this custom Sling Logger?",
    "answers": [
      {
        "text": "com.project.core.slinglog",
        "response": false
      },
      {
        "text": "com.project.core.MyClass.log",
        "response": false
      },
      {
        "text": "com.project.core.MyClass",
        "response": true
      },
      {
        "text": "com.project.core.log",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "When creating a proxy component for a core component, which property in the cq:dialog is used to ensure that the custom dialog inherits the core component's dialog settings?",
    "answers": [
      {
        "text": "cq:template",
        "response": false
      },
      {
        "text": "sling:resourceType",
        "response": false
      },
      {
        "text": "jr:primaryType",
        "response": false
      },
      {
        "text": "sling:resourceSuperType",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "An eCommerce Company wants to create or reuse product descriptions, specifications, and related articles across their website, mobile app and chatbot. Which AEM feature should be used to meet this goal. What is the option AEM provides?",
    "answers": [
      {
        "text": "Experience Fragments",
        "response": false
      },
      {
        "text": "Content Fragments",
        "response": true
      },
      {
        "text": "Experience Modules",
        "response": false
      },
      {
        "text": "Content Models",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A team is designing a promotional landing page that includes a reusable banner, call-to-action buttons, and a product carousel. The design should be consistent across different marketing campaigns. Which AEM feature would be most effective for this purpose?",
    "answers": [
      {
        "text": "Experience Fragments",
        "response": true
      },
      {
        "text": "Content Fragments",
        "response": false
      },
      {
        "text": "Component Libraries",
        "response": false
      },
      {
        "text": "Page Templates",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "Review the following HTL code snippet: &lt div data-sly-use.testComponent='${'com.adobe.core.models.TestComponent' @ testParam='testValue'}'&gt;&lt;/div&gt.  Which approach correctly read the value of testParam in Sling model?",
    "answers": [
      {
        "text": "@Inject @Prop('testParam')",
        "response": false
      },
      {
        "text": "@RequestAttribute(name = 'testParam')",
        "response": true
      },
      {
        "text": "@Inject(name = 'testParam')",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer needs to develop a custom Workflow Process. Which option represents a valid implementation?",
    "answers": [
      {
        "text": "@Component(service = {WorkflowProcess.class},property = {process.label=Label,process.description=Description.})public class CustomProcess extends WorkflowProcess {...}",
        "response": false
      },
      {
        "text": "@Component(service = {GraniteWorkflowProcess.class},property = {process.label=Label,process.description=Description.})public class CustomProcess implements GraniteWorkflowProcess {...}",
        "response": false
      },
      {
        "text": "@Component(service = {WorkflowProcess.class},property = {process.label=Label,process.description=Description.})public class CustomProcess implements WorkflowProcess {...}",
        "response": true
      },
      {
        "text": "@Component(service = {GraniteWorkflowProcess.class},property = {process.label=Label,process.description=Description.})public class CustomProcess extends GraniteWorkflowProcess {...}",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer has created a series of css based style modifiers for the Breadcrumb component and wants to make these options available to AEM content authors. What is the most modular way to modify the page template so these options are available to content authors?",
    "answers": [
      {
        "text": "Adding the CSS classes for each style modifier to the Default CSS Classes field in the Breadcrumb components Policy Settings",
        "response": false
      },
      {
        "text": "Adding the CSS classes for each style modifier to the Allowed Styles with appropriate Group Names and Style Names within the main Layout Container Policy Settings",
        "response": false
      },
      {
        "text": "Adding the CSS classes for each style modifier to the Default CSS Classes field in the Page Policy",
        "response": false
      },
      {
        "text": "Adding the CSS classes for each style modifier to the Allowed Styles with appropriate Group Names and Style Names within the Breadcrumb components Policy Settings",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer needs to use the AEM Core Components. What is the recommended way to complete this task?",
    "answers": [
      {
        "text": "By changing their component group to use them directly in editor",
        "response": false
      },
      {
        "text": "By referencing them directly from the content",
        "response": false
      },
      {
        "text": "By using proxy components",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer has created a custom component and wants to make it available for content authoring in a particular template used across the site. What are the correct steps to enable the component?",
    "answers": [
      {
        "text": "Add the component to a componentGroup and enable the componentGroup in the Layout Container Policy",
        "response": true
      },
      {
        "text": "Add the component to a componentGroup and enable the componentGroup via the Template Page Policy",
        "response": false
      },
      {
        "text": "Add the component by including its client library category via the Template Page Policy",
        "response": false
      },
      {
        "text": "Add the component to a componentGroup and include it within the Initial Content",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "What is the difference between a Workflow Model and a Workflow Process?",
    "answers": [
      {
        "text": "A Workflow Process is a set of Workflow Models, configured for Apache Granite. A Workflow Model is a Java Class. ",
        "response": false
      },
      {
        "text": "A Workflow Process is a set of Workflow Models, configured for Apache Sling. A Workflow Model is a Java Class. ",
        "response": false
      },
      {
        "text": "A Workflow Model is a set of Workflow Processes, configured for Apache Granite. A Workflow Process is a Java Class. ",
        "response": true
      },
      {
        "text": "A Workflow Model is a set of Workflow Processes, configured for Apache Sling. A Workflow Process is a Java Class. ",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer needs to provide a Workflow Model via the code. On which AEM paths does the developer need to provide configurations for that Workflow Model?",
    "answers": [
      {
        "text": "/conf/myproject/settings/workflow/models  /apps/workflow/models/myproject",
        "response": false
      },
      {
        "text": "/conf/myproject/settings/workflow/models  /var/workflow/models/myproject",
        "response": true
      },
      {
        "text": "/apps/myproject/settings/workflow/models  /var/workflow/models/myproject",
        "response": false
      },
      {
        "text": "/conf/myproject/settings/workflow/models  /etc/workflow/models/myproject",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "An outdoor gear retailer wants to create multiple experience themes based on various outdoor gears like Cycle, Tent, Grill, Rucksack etc. They have a need to reuse the themes across multiple channels. The developer decided to use Experience Fragment Features of AEM. What is a sub feature of experience fragments that helps to maintain consistency across Experience Fragments variations? ",
    "answers": [
      {
        "text": "Adaptive Image",
        "response": false
      },
      {
        "text": "Building Blocks",
        "response": true
      },
      {
        "text": "Responsive Grid",
        "response": false
      },
      {
        "text": "Content Fragment",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "An AEM sites developer is working on the development of a 'Hello World' component and wants to facilitate the mapping of data from the JCR to Java variables. Which feature should the developer use to provide this facilitation?",
    "answers": [
      {
        "text": "Sling Models",
        "response": true
      },
      {
        "text": "Client-Side Libraries",
        "response": false
      },
      {
        "text": "HTL and Dialogs",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "Which AEM Log will be relevant for cache hit ratio optimization in AEM as a Cloud Service?",
    "answers": [
      {
        "text": "CDN Logs",
        "response": true
      },
      {
        "text": "Request Log",
        "response": false
      },
      {
        "text": "Access Log",
        "response": false
      },
      {
        "text": "Dispatcher Log",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer has decided to use Experience Fragments in Adobe Experience Manager (AEM). What is the primary reason that a developer would make this choice? ",
    "answers": [
      {
        "text": "To create reusable content that can be used across different channels",
        "response": true
      },
      {
        "text": "To manage and organize digital assets like images and videos in a central repository",
        "response": false
      },
      {
        "text": "To customize page templates and their associated components",
        "response": false
      },
      {
        "text": "To define and enforce permissions and roles for different users within AEM",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer must use print -314% in a webpage. Assuming piValue = -3.14. Which HTL approach would be used?",
    "answers": [
      {
        "text": "${'#%' @ format=piValue percentage = 100}",
        "response": false
      },
      {
        "text": "${'#%' @ format=piValue}",
        "response": true
      },
      {
        "text": "${'-#.##%' @ format=piValue}",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer needs to determine why a page that should be available is presenting a 403 Error Code, indicating that it is blocked. Which log file should be examined?",
    "answers": [
      {
        "text": "Audit Log (audit.log)",
        "response": false
      },
      {
        "text": "Error Log (error.log)",
        "response": false
      },
      {
        "text": "Access Log (access.log)",
        "response": false
      },
      {
        "text": "Dispatcher Log (dispatcher.log)",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer is using a Sling Model to apply some business logic to the values stored in the JCR before outputting them to the page, and all injected fields are optional for this model. What is the proper way to apply this behavior on the class level?",
    "answers": [
      {
        "text": "defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL",
        "response": true
      },
      {
        "text": "requiredInjectionStrategy = FALSE",
        "response": false
      },
      {
        "text": "injectionStrategy = InjectionStrategy.OPTIONAL",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer wants to enable styling and development based on the static output of AEM webpages within the ui.frontend module. What should be configured?",
    "answers": [
      {
        "text": "Webpack in the AEM Project Archetype",
        "response": true
      },
      {
        "text": "AEM's server-side rendering mechanism",
        "response": false
      },
      {
        "text": "Automated deployment of AEM components",
        "response": false
      },
      {
        "text": "AEM's workflow system",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "Which plugin cleans the container project’s target folder before Maven build?",
    "answers": [
      {
        "text": "maven-clean-plugin",
        "response": true
      },
      {
        "text": "mvn-clean-plugin",
        "response": false
      },
      {
        "text": "maven-src-plugin",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer needs to set up a new AEM project archetype for a Single Page App. Which is compatible for the frontendModule property?",
    "answers": [
      {
        "text": "general",
        "response": false
      },
      {
        "text": "react",
        "response": true
      },
      {
        "text": "webpack",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "How would a developer define global project properties in Maven project structure?",
    "answers": [
      {
        "text": "<properties> section of the parent pom.xml",
        "response": true
      },
      {
        "text": "<properties> section of the 'core' package pom.xml",
        "response": false
      },
      {
        "text": "<properties> section of the 'all' content package pom.xml",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "How should a developer approach applying AEM Maintenance Releases to ensure minimal disruption to the existing AEM environment?",
    "answers": [
      {
        "text": "Skip the maintenance releases and wait for major version updates to ensure more comprehensive changes.t",
        "response": false
      },
      {
        "text": "Test the maintenance release in a staging environment first to identify any potential issues before applying it to the production environment.",
        "response": true
      },
      {
        "text": "Only apply maintenance releases when a critical issue is reported by users.",
        "response": false
      },
      {
        "text": "Apply the maintenance release directly to the production environment to immediately benefit from the latest updates and fixes.",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "Which offloading-related service is used by each AEM instance to connect to AEM Topology Connector?",
    "answers": [
      {
        "text": "Topology Connector Service",
        "response": false
      },
      {
        "text": "Cluster Service",
        "response": false
      },
      {
        "text": "Discovery Service",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "What is the primary purpose of AEM Maintenance Releases?",
    "answers": [
      {
        "text": "To update the AEM interface and user experience for improved usability",
        "response": false
      },
      {
        "text": "To introduce new features and major updates that significantly change the functionality of AEM",
        "response": false
      },
      {
        "text": "To deprecate older versions of AEM and enforce mandatory upgrades",
        "response": false
      },
      {
        "text": "To provide bug fixes, security patches, and performance improvements for existing features without introducing new functionalities",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "The replication queue is blocked when a developer is trying to replicate namespace information from the author instance to the publish instance. What are two possible reasons for this problem? (Choose two.)",
    "answers": [
      {
        "text": "The administrator does not have jcr:namespaceManagement privilege at the repository level.",
        "response": false
      },
      {
        "text": "The replication user does not have read and write privileges at the path where the content is installed.",
        "response": true
      },
      {
        "text": "The replication user does not have read and write privileges at the path where the content is installed.",
        "response": true
      },
      {
        "text": "The administrator does not have read and write privileges at the path where the content is installed.",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "Which AEM topology is best suited for a highly scalable, cloud-native architecture with continuous delivery of updates and seamless auto-scaling capabilities?",
    "answers": [
      {
        "text": "AEM On-Premise",
        "response": false
      },
      {
        "text": "AEM Hybrid Cloud",
        "response": false
      },
      {
        "text": "AEMaaCS",
        "response": true
      },
      {
        "text": "AEM Managed Service",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer is finding problems with replications. Which two steps should be used to determine the nature of these problems? (Choose two.)",
    "answers": [
      {
        "text": "Check the Author Permission",
        "response": false
      },
      {
        "text": "Check the AEM request logs",
        "response": false
      },
      {
        "text": "Make sure the Replication agent is enabled",
        "response": true
      },
      {
        "text": "Make sure the Queue is not paused",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "What should an Adobe Experience Manager developer use to reindex the Oak Repository?",
    "answers": [
      {
        "text": "Oak Index Definition Generator",
        "response": true
      },
      {
        "text": "AEM Repository Index",
        "response": false
      },
      {
        "text": "JCR Index Wizard",
        "response": false
      },
      {
        "text": "Sling Index Configurator",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A company wants to use page rename workflow. The AEM developer created the workflow and initiated it. The system experienced a performance problem, and the developer suspects it is a concurrency issue with the workflow. Which AEM log will be the best choice to analyze the issue?",
    "answers": [
      {
        "text": "Request.log",
        "response": true
      },
      {
        "text": "HTTP Access logs",
        "response": false
      },
      {
        "text": "Output.log",
        "response": false
      },
      {
        "text": "AEM Publish Dispatcher logs",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "We can delete files from the CQ cache by using an HTTP request. Which is the correct HTTP request syntax?",
    "answers": [
      {
        "text": "GET /dispatcher/invalidate.cache HTTP/1.1  CQ-Action: Replicate  CQ-Handle: path-pattern  Content-Length: 0",
        "response": false
      },
      {
        "text": "POST /dispatcher/invalidate.cache HTTP/1.1  CQ-Action: Deactivate  CQ-Handle: path-pattern  Content-Length: 0",
        "response": false
      },
      {
        "text": "POST /dispatcher/invalidate.cache HTTP/1.1  CQ-Action: Activate  CQ-Handle: path-pattern  Content-Length: 0",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer is encountering an error related to misconfigured properties in their AEMaaCS environments. After navigating to the Developer Console via Cloud Manager, which two steps could the developer take to begin debugging their environments? (Choose two.)",
    "answers": [
      {
        "text": "Check the status of the Components",
        "response": false
      },
      {
        "text": "Check the status of the OSGI Services",
        "response": true
      },
      {
        "text": "Check the status of the Configurations",
        "response": true
      },
      {
        "text": "Check the status of the Bundles",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer generated a sitemap manually in AEM by copying OOTB generated sitemap configuration file and saved it in helix-sitemap.yaml  with required changes. This site map created some error in Google Search Console Indexing Report. Which log will be used to find when the sitemap was generated and by whom?",
    "answers": [
      {
        "text": "Error.log",
        "response": false
      },
      {
        "text": "Request.log",
        "response": false
      },
      {
        "text": "Audit.log",
        "response": true
      },
      {
        "text": "Access.log",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer is troubleshooting an issue where content is not replicating from Author to Publish environments in AEM. What is the first step the developer should take?",
    "answers": [
      {
        "text": "Disable all replication agents and re-enable them",
        "response": false
      },
      {
        "text": "Check the replication logs on the Author instance for errors",
        "response": true
      },
      {
        "text": "Restart the Author instance immediately",
        "response": false
      },
      {
        "text": "Re-index all the content in the Publish instance",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "An Adobe Experience Manager (AEM) developer has noticed that some pages on the site are not updating immediately after content changes are published. Users are still seeing the old content even though it has been updated in AEM. The developer suspects the issue is related to the Dispatcher caching. What is the quickest step to debug and resolve this issue?",
    "answers": [
      {
        "text": "Check the Dispatcher Cache Files to verify if the outdated content is still present",
        "response": false
      },
      {
        "text": "Verify the setting and configuration of the invalidation rule at the Content Delivery Network (CDN) level",
        "response": false
      },
      {
        "text": "Verify that the Dispatcher filter rules to ensure that the correct paths are being cached or excluded from caching",
        "response": false
      },
      {
        "text": "Check the Dispatcher Flush Agent to ensure that it is properly configured in AEM",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer is facing an issue that the client libraries under /apps is not exposed via /etc.clientlibs/. What is the developer's first step to resolve this issue?",
    "answers": [
      {
        "text": "Check whether the client libraries are present under /etc or not",
        "response": false
      },
      {
        "text": "Check whether the dependencies of client libraries are resolved or not",
        "response": false
      },
      {
        "text": "Check whether the allowProxy property is set to true or not",
        "response": true
      },
      {
        "text": "Check whether the client libraries are properly embedded or not",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "An Adobe Experience Manager (AEM) developer responsible for maintaining a large website has noticed that some pages are loading slower than expected and other pages are returning outdated content despite recent updates. The developer suspects there might be an issue with the Dispatcher cache configuration. Which step should be taken to debug and resolve this issue?",
    "answers": [
      {
        "text": "Use a different browser to see if the issue persists in order to rule out browser-specific caching issues",
        "response": false
      },
      {
        "text": "Verify the cache.rules configuration in the Dispatcher to ensure that the appropriate file types (e.g., HTML, JSON) and paths are being cached and that invalidation rules are properly set up",
        "response": false
      },
      {
        "text": "Ensure that the Dispatcher farm configuration is set up correctly, including settings for load balancing, cache root directories, and invalidation rules",
        "response": false
      },
      {
        "text": "Review the Dispatcher log files to analyze cache hits and misses and to see if there are any patterns indicating why some pages are slower or showing outdated content",
        "response": true
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer finds an AEM component is failing to load properly on a page, and no errors are visible in the browser. What is a common first step in debugging the issue?",
    "answers": [
      {
        "text": "Check the AEM error.log file for any backend issues",
        "response": true
      },
      {
        "text": "Disable the component and use a placeholder",
        "response": false
      },
      {
        "text": "Rebuild the component from scratch",
        "response": false
      },
      {
        "text": "Clear the browser cache and reload the page",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "A developer observes that clientlibs are not getting minified. Which step should the developer take first to check on this issue?",
    "answers": [
      {
        "text": "Check if minify option is enabled at AEM HTML Library Manager",
        "response": true
      },
      {
        "text": "Check if the user has sufficient permission to access clientlibs folder",
        "response": false
      },
      {
        "text": "Check if the clientlibs is updated to the latest version",
        "response": false
      },
      {
        "text": "Check if a minify library is correctly imported",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "The JavaScript Use API is deprecated in AEM as a Cloud Service. What is the recommended approach to replace it?",
    "answers": [
      {
        "text": "Client-side JavaScript in Client Libraries",
        "response": false
      },
      {
        "text": "OSGi services directly in HTL",
        "response": false
      },
      {
        "text": "Java Use API",
        "response": true
      },
      {
        "text": "Server-side JavaScript with Nashorn",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "An author notices that requests to URLs containing query parameters are not being served by the Dispatcher. Which Dispatcher configuration should be reviewed to address this issue?",
    "answers": [
      {
        "text": "/renderers",
        "response": false
      },
      {
        "text": "/filter",
        "response": true
      },
      {
        "text": "/cache",
        "response": false
      },
      {
        "text": "/rules",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "You are performing a Custom Standalone Installation of Adobe Experience Manager. Which of the following are valid Quickstart JAR file names? (Select all that apply)",
    "answers": [
      {
        "text": "cq5-author-p4502.jar",
        "response": true
      },
      {
        "text": "cq_author_4502.jar",
        "response": false
      },
      {
        "text": "cq5-author-p4502-4503.jar",
        "response": true
      },
      {
        "text": "cq-author-4502-p4503.jar",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "When running Adobe Experience Manager in a local environment, where are the log files located by default?",
    "answers": [
      {
        "text": "crx-quickstart/bin/logs",
        "response": false
      },
      {
        "text": "crx-quickstart/logs",
        "response": true
      },
      {
        "text": "crx-quickstart/conf/master/logs",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  },
  {
    "title": "In AEM, what is the key method to debug and view individual files (instead of minified/merged output) for Client Libraries (Clientlibs) when testing on a page?",
    "answers": [
      {
        "text": "Append ?debugClientLibs=true to the page URL",
        "response": true
      },
      {
        "text": "Append ?wcmmode=disabled to the page URL",
        "response": false
      },
      {
        "text": "Enable CRXDE Lite Developer Mode from /crx/de",
        "response": false
      },
      {
        "text": "Set minify=false in the cq:ClientLibraryFolder node",
        "response": false
      }
    ],
    "explanation": "",
    "resources": []
  }
];

export default questions;
