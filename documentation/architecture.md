# AWS S3 Architecture

## Overview

Amazon S3 is an object storage service that can also host static websites through its website hosting feature.

This lab explored the basic architecture and configuration required for static website hosting.

## Architecture Diagram

```text
       Website Files
       HTML / CSS / JS
              |
              |
        AWS Management
            Console
              |
              |
          S3 Bucket
      my-testing-web255
              |
              |
    Static Website Hosting
              |
              |
       Index Document
          home.html
```

## Main Components

### 1. Amazon S3

Amazon Simple Storage Service is an object storage service used to store and retrieve data.

### 2. S3 Bucket

A bucket is a container for storing objects in Amazon S3.

Bucket used in this project:

`my-testing-web255`

### 3. S3 Objects

Objects are individual files stored inside an S3 bucket.

Files used:

- home.html
- script.js
- style.css

### 4. Static Website Hosting

S3 supports hosting static website content such as HTML, CSS, and JavaScript.

### 5. Index Document

The index document is the default page served when a visitor accesses the website root.

Configured index document:

`home.html`

## Important Concept: Object Keys

S3 uses object keys rather than traditional filesystem directories.

Example:

`testing_website/home.html`

Here, `testing_website/` is a prefix in the object key, not a traditional directory.