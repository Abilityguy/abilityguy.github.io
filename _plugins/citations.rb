# Author–year citations that link straight to the paper, natbib style.
#
#   {% citep kingma2015adam %}                 -> (Kingma & Ba, 2015)
#   {% citep kingma2015adam, gupta2018shampoo %} -> (Kingma & Ba, 2015; Gupta et al., 2018)
#   {% citet kingma2015adam %}                 -> Kingma & Ba (2015)
#
# Each post lives in its own folder with its bibliography beside it:
#
#   _posts/optimizer-hessian/2026-11-26-optimizer-hessian.md
#   _posts/optimizer-hessian/references.bib
#
# Set `bib: other.bib` in the front matter to use a different file in that folder.
#
# The link goes to the entry's `url`, else its `doi`, else its arXiv `eprint`.
# An unknown key shows up as "(?key)" in the page and a warning in the build log.
module Jekyll
  module Citations
    require 'bibtex'
    require 'cgi'

    @cache = {}

    def self.path(site, page)
      return nil unless page['path']
      folder = File.dirname(File.expand_path(page['path'], site.source))
      File.join(folder, page['bib'] || 'references.bib')
    end

    def self.bibliography(site, page)
      path = path(site, page)
      return nil unless path && File.exist?(path)

      mtime = File.mtime(path)
      cached = @cache[path]
      return cached[:bib] if cached && cached[:mtime] == mtime

      bib = BibTeX.open(path, filter: :latex)
      @cache[path] = { mtime: mtime, bib: bib }
      bib
    end

    def self.clean(text)
      text.to_s.delete('{}').strip
    end

    def self.authors(entry)
      names = entry.respond_to?(:author) && entry.author ? entry.author : entry.editor
      last = (names || []).map { |n| clean(n.respond_to?(:last) ? n.last : n) }
      case last.size
      when 0 then '?'
      when 1 then last[0]
      when 2 then "#{last[0]} & #{last[1]}"
      else "#{last[0]} et al."
      end
    end

    def self.link(entry)
      return clean(entry.url) if entry.field?(:url)
      return "https://doi.org/#{clean(entry.doi)}" if entry.field?(:doi)
      return "https://arxiv.org/abs/#{clean(entry.eprint)}" if entry.field?(:eprint)
      nil
    end

    class CiteTag < Liquid::Tag
      def initialize(tag_name, markup, tokens)
        super
        @textual = tag_name == 'citet'
        @keys = markup.split(/[\s,]+/).reject(&:empty?)
      end

      def render(context)
        site = context.registers[:site]
        page = context.registers[:page]
        bib = Citations.bibliography(site, page)

        parts = @keys.map do |key|
          entry = bib && bib[key]
          unless entry
            looked = Citations.path(site, page).to_s.delete_prefix("#{site.source}/")
            Jekyll.logger.warn 'Citations:', "no entry '#{key}' for #{page['path']} (looked in #{looked})"
            next "?#{key}"
          end
          who = CGI.escapeHTML(Citations.authors(entry))
          year = CGI.escapeHTML(Citations.clean(entry.year))
          text = @textual ? "#{who} (#{year})" : "#{who}, #{year}"
          url = Citations.link(entry)
          if url
            title = CGI.escapeHTML(Citations.clean(entry.title))
            %(<a class="citation" href="#{CGI.escapeHTML(url)}" title="#{title}">#{text}</a>)
          else
            Jekyll.logger.warn 'Citations:', "entry '#{key}' has no url, doi or eprint to link to"
            text
          end
        end

        @textual ? parts.join('; ') : "(#{parts.join('; ')})"
      end
    end
  end
end

Liquid::Template.register_tag('citep', Jekyll::Citations::CiteTag)
Liquid::Template.register_tag('citet', Jekyll::Citations::CiteTag)
