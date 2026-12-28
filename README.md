# AWS S3 Static Website Hosting – Configuration & Troubleshooting Lab

## Project Overview

This project demonstrates hands-on practice with Amazon Simple Storage Service (Amazon S3), focusing on bucket creation, static website hosting configuration, object management, versioning, and troubleshooting.

The objective was to understand how static websites can be hosted using AWS S3 and how common configuration issues can be identified.

## AWS Configuration

| Configuration | Details |
|---|---|
| AWS Service | Amazon S3 |
| Bucket Name | `my-testing-web255` |
| AWS Region | `eu-north-1` |
| Hosting Type | Static Website Hosting |
| Index Document | `home.html` |

## Technologies Used

- Amazon S3
- AWS Management Console
- HTML
- CSS
- JavaScript

## Project Implementation

### 1. S3 Bucket Creation
Created an S3 bucket named `my-testing-web255` in the `eu-north-1` region.

### 2. Static Website Hosting
Enabled the Static Website Hosting feature and configured `home.html` as the index document.

### 3. Website File Upload
Uploaded the following website files inside the `testing_website/` folder:

- `home.html`
- `script.js`
- `style.css`

### 4. Troubleshooting
Encountered and investigated configuration errors related to object paths and index document settings.

### 5. S3 Versioning and Bucket Deletion
Explored bucket versioning and learned that previous object versions must also be deleted before a versioned bucket can be removed.

The bucket was successfully deleted after removing its stored versions and objects.

## Issues Encountered

- `404 Not Found – NoSuchKey`
- `The IndexDocument Suffix is not well formed`

Detailed explanations are available in `documentation/troubleshooting.md`.

## Project Status

**Configuration and troubleshooting practice completed. Final successful public website hosting was not verified.**

## Learning Outcomes

- Understanding Amazon S3 buckets and objects.
- Configuring static website hosting.
- Understanding index document configuration.
- Learning about S3 object keys and prefixes.
- Exploring S3 versioning.
- Understanding bucket deletion requirements.
- Troubleshooting common S3 configuration errors.

## Project Demonstration

Video: [Add YouTube Video Link Here]

## Author

**Saurabh Pandey**

MCA Student | Aspiring Cloud & DevOps Engineer

GitHub: https://github.com/saurabhpandey-dev