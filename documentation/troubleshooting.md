# AWS S3 Troubleshooting Documentation

During this practical session, two configuration errors were encountered.

## Issue 1: 404 Not Found – NoSuchKey

### Error

`404 Not Found – NoSuchKey`

### Problem

The S3 static website endpoint could not find the configured index document.

The files were uploaded inside the following folder:

```text
testing_website/
    home.html
    script.js
    style.css
```

However, the index document was configured as:

`home.html`

S3 searched for `home.html` at the bucket root, but the object was stored under the `testing_website/` prefix.

### Solution

For the configured index document `home.html`, the simplest solution is to upload the file directly into the bucket root.

Expected structure:

```text
S3 Bucket
│
├── home.html
├── script.js
└── style.css
```

Alternatively, a different hosting configuration or routing approach can be used when keeping files under a prefix.

## Issue 2: The IndexDocument Suffix Is Not Well Formed

### Error

`The IndexDocument Suffix is not well formed`

### Problem

The following value was entered in the Index Document field:

`testing_website/home.html`

The index document suffix field expects a document filename, not a path containing folder separators.

### Solution

Use:

`home.html`

Move the file to the bucket root if using this index document configuration.

## Issue 3: S3 Bucket Deletion Problem

### Problem

The bucket could not be deleted while previous object versions remained.

### Reason

When S3 Versioning is enabled, deleting an object does not necessarily permanently remove its older versions.

### Solution

1. Open the S3 bucket.
2. Navigate to the Objects tab.
3. Show versions.
4. Delete the required object versions and delete markers.
5. Verify the bucket is empty.
6. Delete the bucket.

## Key Learning

Troubleshooting AWS services requires understanding object structure, configuration fields, access permissions, and resource lifecycle management.